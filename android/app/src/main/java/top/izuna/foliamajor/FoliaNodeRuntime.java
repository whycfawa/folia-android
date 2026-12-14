package top.izuna.foliamajor;

import android.content.Context;
import android.content.SharedPreferences;
import android.util.Log;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.TimeUnit;

import okhttp3.MediaType;
import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.RequestBody;
import okhttp3.Response;

/**
 * The Android side of the embedded Node runtime.
 *
 * Node itself is a native library (libnode.so). This class only starts it, prepares the asset
 * entry and the mods state file, and talks to its loopback HTTP host for rpc/events.
 */
final class FoliaNodeRuntime {
    private static final String TAG = "FoliaNode";
    private static final String PORT_FILE = "node-port";
    private static final String STATE_FILE = "mods-state.json";
    private static final String HOST_FILE = "host.json";
    private static final MediaType JSON = MediaType.get("application/json; charset=utf-8");

    private static final Object LOCK = new Object();
    private static final OkHttpClient HTTP = new OkHttpClient.Builder()
            .connectTimeout(5, TimeUnit.SECONDS)
            .readTimeout(40, TimeUnit.SECONDS)
            .writeTimeout(40, TimeUnit.SECONDS)
            .build();

    private static volatile boolean started;
    private static volatile String error = "";
    private static volatile Thread thread;

    static {
        System.loadLibrary("folia_node");
    }

    private static native int startNode(String entry, String modsDir, String dataDir,
                                        String filesDir, String cacheDir);

    private FoliaNodeRuntime() {}

    static void ensureStarted(Context context) {
        synchronized (LOCK) {
            if (started) return;
            Context app = context.getApplicationContext();
            File filesDir = app.getFilesDir();
            File modsDir = new File(filesDir, "mods");
            File dataDir = new File(filesDir, "node-data");
            File assetsDir = new File(filesDir, "node");
            if (!modsDir.isDirectory() && !modsDir.mkdirs() && !modsDir.isDirectory()) {
                error = "mods directory is unavailable";
                return;
            }
            if (!dataDir.isDirectory() && !dataDir.mkdirs() && !dataDir.isDirectory()) {
                error = "node data directory is unavailable";
                return;
            }
            if (!assetsDir.isDirectory() && !assetsDir.mkdirs() && !assetsDir.isDirectory()) {
                error = "node asset directory is unavailable";
                return;
            }
            try {
                copyAssets(app, assetsDir);
                writeHostFile(app, dataDir);
                writeModsState(app, modsDir, dataDir);
            } catch (Exception failure) {
                error = failure.getMessage() == null ? failure.toString() : failure.getMessage();
                Log.w(TAG, "node preparation failed", failure);
                return;
            }
            started = true;
            error = "";
            thread = new Thread(() -> {
                try {
                    Log.i(TAG, "starting Node " + assetsDir + "/bootstrap.cjs");
                    int code = startNode(
                            new File(assetsDir, "bootstrap.cjs").getAbsolutePath(),
                            modsDir.getAbsolutePath(),
                            dataDir.getAbsolutePath(),
                            filesDir.getAbsolutePath(),
                            app.getCacheDir().getAbsolutePath());
                    if (code != 0) Log.w(TAG, "Node exited with code " + code);
                } catch (Throwable failure) {
                    error = failure.getMessage() == null ? failure.toString() : failure.getMessage();
                    Log.e(TAG, "Node start failed", failure);
                } finally {
                    started = false;
                }
            }, "FoliaNode");
            thread.start();
        }
        waitForPort(new File(context.getApplicationContext().getFilesDir(), "node-data"), 20000L);
    }

    private static void waitForPort(File dataDir, long limitMs) {
        File portFile = new File(dataDir, PORT_FILE);
        long deadline = System.currentTimeMillis() + limitMs;
        while (System.currentTimeMillis() < deadline) {
            if (portFile.isFile() && portFile.length() > 0) return;
            try {
                Thread.sleep(100L);
            } catch (InterruptedException interrupted) {
                Thread.currentThread().interrupt();
                return;
            }
        }
    }

    private static int port(Context context) {
        File file = new File(context.getFilesDir(), "node-data/" + PORT_FILE);
        try {
            String text = new String(readAllBytes(file), StandardCharsets.UTF_8).trim();
            return text.isEmpty() ? 0 : Integer.parseInt(text);
        } catch (Exception ignored) {
            return 0;
        }
    }

    static JSONObject status(Context context) {
        JSONObject result = new JSONObject();
        try {
            int port = port(context);
            result.put("running", started && port > 0);
            result.put("port", port);
            result.put("error", error);
            result.put("version", BuildConfig.VERSION_NAME);
        } catch (Exception failure) {
            Log.w(TAG, "status failed", failure);
        }
        return result;
    }

    static JSONObject rpc(Context context, String modId, String name, String argsJson) {
        JSONObject answer = new JSONObject();
        try {
            ensureStarted(context);
            int port = port(context);
            if (port <= 0) {
                answer.put("ok", false);
                answer.put("error", error.isEmpty() ? "node-not-running" : error);
                return answer;
            }
            JSONObject message = new JSONObject();
            message.put("modId", modId);
            message.put("name", name);
            message.put("args", new JSONArray(argsJson == null || argsJson.isEmpty() ? "[]" : argsJson));
            return new JSONObject(post("http://127.0.0.1:" + port + "/rpc", message.toString()));
        } catch (Exception failure) {
            try {
                answer.put("ok", false);
                answer.put("error", failure.getMessage() == null ? failure.toString() : failure.getMessage());
            } catch (Exception ignored) {
                // Nothing else to do.
            }
            return answer;
        }
    }

    static JSONObject events(Context context, long since) {
        JSONObject answer = new JSONObject();
        try {
            ensureStarted(context);
            int port = port(context);
            if (port <= 0) {
                answer.put("events", new JSONArray());
                answer.put("next", since);
                return answer;
            }
            return new JSONObject(get("http://127.0.0.1:" + port + "/events?since=" + since));
        } catch (Exception failure) {
            try {
                answer.put("events", new JSONArray());
                answer.put("next", since);
                answer.put("error", failure.getMessage() == null ? failure.toString() : failure.getMessage());
            } catch (Exception ignored) {
                // Nothing else to do.
            }
            return answer;
        }
    }

    static void requestReload(Context context) {
        new Thread(() -> {
            try {
                Context app = context.getApplicationContext();
                File modsDir = new File(app.getFilesDir(), "mods");
                File dataDir = new File(app.getFilesDir(), "node-data");
                if (modsDir.isDirectory() && dataDir.isDirectory()) {
                    writeModsState(app, modsDir, dataDir);
                }
                ensureStarted(context);
                int port = port(context);
                if (port > 0) post("http://127.0.0.1:" + port + "/reload", "{}");
            } catch (Exception failure) {
                Log.w(TAG, "mod reload failed", failure);
            }
        }, "FoliaNodeReload").start();
    }

    /** Removes what a mod's main entry kept under the Node data directory, then starts it again. */
    static void clearModData(Context context, String modId) {
        new Thread(() -> {
            try {
                File root = context.getFilesDir();
                deleteRecursive(new File(root, "node-data/mods-data/" + modId));
                deleteRecursive(new File(root, "node-data/mods-cache/" + modId));
                requestReload(context);
            } catch (Exception failure) {
                Log.w(TAG, "mod data clear failed: " + modId, failure);
            }
        }, "FoliaNodeClear").start();
    }

    /** The same data.json / secrets.json the Node host reads and writes. */
    static String readModData(Context context, String modId, String kind) {
        File root = context.getFilesDir();
        File file = new File(root, "node-data/mods-data/" + modId
                + ("secrets".equals(kind) ? "/secrets.json" : "/data.json"));
        try {
            return new String(readAllBytes(file), StandardCharsets.UTF_8);
        } catch (Exception ignored) {
            return "{}";
        }
    }

    /** Writes the shared data file atomically, so Node never sees a half-written JSON document. */
    static void writeModData(Context context, String modId, String kind, String json) throws IOException {
        File root = context.getFilesDir();
        File file = new File(root, "node-data/mods-data/" + modId
                + ("secrets".equals(kind) ? "/secrets.json" : "/data.json"));
        writeAtomic(file, json == null ? "{}" : json);
    }

    /** The renderer pushes the playback snapshot here; api.runtime.getSnapshot() reads it. */
    static void writeRuntimeSnapshot(Context context, String json) throws IOException {
        File file = new File(context.getFilesDir(), "node-data/runtime.json");
        writeAtomic(file, json == null ? "{}" : json);
    }

    static String readRuntimeState(Context context) {
        File file = new File(context.getFilesDir(), "node-data/mods-runtime.json");
        try {
            return new String(readAllBytes(file), StandardCharsets.UTF_8);
        } catch (Exception ignored) {
            return "{\"results\":[]}";
        }
    }

    private static void deleteRecursive(File target) throws IOException {
        if (target == null || !target.exists()) return;
        File[] children = target.listFiles();
        if (children != null) {
            for (File child : children) deleteRecursive(child);
        }
        if (!target.delete() && target.exists()) {
            throw new IOException("could not remove " + target);
        }
    }

    private static String post(String url, String body) throws IOException {
        Request request = new Request.Builder()
                .url(url)
                .post(RequestBody.create(body, JSON))
                .build();
        try (Response response = HTTP.newCall(request).execute()) {
            return response.body() == null ? "{}" : response.body().string();
        }
    }

    private static String get(String url) throws IOException {
        Request request = new Request.Builder().url(url).get().build();
        try (Response response = HTTP.newCall(request).execute()) {
            return response.body() == null ? "{}" : response.body().string();
        }
    }

    private static void copyAssets(Context context, File destination) throws IOException {
        String[] names = context.getAssets().list("node");
        if (names == null) return;
        for (String name : names) {
            try (InputStream input = context.getAssets().open("node/" + name);
                 OutputStream output = new FileOutputStream(new File(destination, name))) {
                byte[] buffer = new byte[16 * 1024];
                int read;
                while ((read = input.read(buffer)) > 0) output.write(buffer, 0, read);
            }
        }
    }

    private static void writeHostFile(Context context, File dataDir) throws Exception {
        JSONObject host = new JSONObject();
        host.put("version", BuildConfig.VERSION_NAME);
        String locale = java.util.Locale.getDefault().toLanguageTag();
        host.put("locale", locale != null && locale.toLowerCase().startsWith("zh") ? "zh-CN"
                : locale != null ? locale : "en");
        writeText(new File(dataDir, HOST_FILE), host.toString());
    }

    private static void writeModsState(Context context, File modsDir, File dataDir) throws Exception {
        SharedPreferences prefs = context.getSharedPreferences("folia_mods", 0);
        JSONArray mods = new JSONArray();
        File[] children = modsDir.listFiles();
        if (children != null) {
            for (File child : children) {
                if (!child.isDirectory()) continue;
                File manifest = findManifest(child);
                if (manifest == null) continue;
                try {
                    JSONObject json = new JSONObject(new String(readAllBytes(manifest), StandardCharsets.UTF_8));
                    String id = json.optString("id", child.getName());
                    JSONObject entry = new JSONObject();
                    entry.put("id", id);
                    entry.put("dir", child.getName());
                    entry.put("manifest", json);
                    entry.put("main", json.optString("main", ""));
                    entry.put("enabled",
                            prefs.getBoolean("enabled:" + child.getName(), false)
                                    || prefs.getBoolean("enabled:" + id, false));
                    mods.put(entry);
                } catch (Exception failure) {
                    Log.w(TAG, "mod manifest read failed: " + child, failure);
                }
            }
        }
        JSONObject state = new JSONObject();
        state.put("mods", mods);
        writeText(new File(dataDir, STATE_FILE), state.toString());
    }

    private static File findManifest(File dir) {
        File direct = new File(dir, "mod.json");
        if (direct.isFile()) return direct;
        File[] children = dir.listFiles();
        if (children != null) {
            for (File child : children) {
                if (!child.isDirectory()) continue;
                File nested = new File(child, "mod.json");
                if (nested.isFile()) return nested;
            }
        }
        return null;
    }

    private static void writeText(File file, String text) throws IOException {
        try (OutputStream output = new FileOutputStream(file)) {
            output.write(text.getBytes(StandardCharsets.UTF_8));
        }
    }

    private static void writeAtomic(File file, String text) throws IOException {
        File parent = file.getParentFile();
        if (parent != null && !parent.isDirectory() && !parent.mkdirs() && !parent.isDirectory()) {
            throw new IOException("could not create " + parent);
        }
        File temp = new File(file.getAbsolutePath() + ".tmp");
        writeText(temp, text);
        if (!temp.renameTo(file)) {
            if (file.exists() && !file.delete()) throw new IOException("could not replace " + file);
            if (!temp.renameTo(file)) throw new IOException("could not replace " + file);
        }
    }

    private static byte[] readAllBytes(File file) throws IOException {
        try (InputStream input = new FileInputStream(file);
             ByteArrayOutputStream output = new ByteArrayOutputStream()) {
            byte[] buffer = new byte[16 * 1024];
            int read;
            while ((read = input.read(buffer)) > 0) output.write(buffer, 0, read);
            return output.toByteArray();
        }
    }
}
