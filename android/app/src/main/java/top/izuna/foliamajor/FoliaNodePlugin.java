package top.izuna.foliamajor;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import org.json.JSONObject;

@CapacitorPlugin(name = "FoliaNode")
public class FoliaNodePlugin extends Plugin {
    @Override
    public void load() {
        new Thread(() -> FoliaNodeRuntime.ensureStarted(getContext()), "FoliaNodeStart").start();
    }

    @PluginMethod
    public void status(PluginCall call) {
        try {
            call.resolve(JSObject.fromJSONObject(FoliaNodeRuntime.status(getContext())));
        } catch (Exception failure) {
            call.reject(failure.getMessage() == null ? "status failed" : failure.getMessage(), failure);
        }
    }

    @PluginMethod
    public void rpc(PluginCall call) {
        String modId = call.getString("modId", "");
        String name = call.getString("name", "");
        String argsJson = call.getString("argsJson", "[]");
        if (modId == null || modId.isEmpty() || name == null || name.isEmpty()) {
            call.reject("modId and name are required");
            return;
        }
        new Thread(() -> {
            JSONObject answer = FoliaNodeRuntime.rpc(getContext(), modId, name, argsJson);
            try {
                call.resolve(JSObject.fromJSONObject(answer));
            } catch (Exception failure) {
                call.reject(failure.getMessage() == null ? "rpc failed" : failure.getMessage(), failure);
            }
        }, "FoliaNodeRpc").start();
    }

    @PluginMethod
    public void events(PluginCall call) {
        long since = call.getLong("since", 0L);
        new Thread(() -> {
            JSONObject answer = FoliaNodeRuntime.events(getContext(), since);
            try {
                call.resolve(JSObject.fromJSONObject(answer));
            } catch (Exception failure) {
                call.reject(failure.getMessage() == null ? "events failed" : failure.getMessage(), failure);
            }
        }, "FoliaNodeEvents").start();
    }

    @PluginMethod
    public void reload(PluginCall call) {
        FoliaNodeRuntime.requestReload(getContext());
        JSObject result = new JSObject();
        result.put("ok", true);
        call.resolve(result);
    }

    @PluginMethod
    public void clearData(PluginCall call) {
        String modId = call.getString("modId", "");
        if (modId == null || modId.isEmpty()) {
            call.reject("modId is required");
            return;
        }
        FoliaNodeRuntime.clearModData(getContext(), modId);
        JSObject result = new JSObject();
        result.put("ok", true);
        call.resolve(result);
    }

    @PluginMethod
    public void readData(PluginCall call) {
        String modId = call.getString("modId", "");
        String kind = call.getString("kind", "data");
        if (modId == null || modId.isEmpty()) {
            call.reject("modId is required");
            return;
        }
        JSObject result = new JSObject();
        result.put("json", FoliaNodeRuntime.readModData(getContext(), modId, kind == null ? "data" : kind));
        call.resolve(result);
    }

    @PluginMethod
    public void writeData(PluginCall call) {
        String modId = call.getString("modId", "");
        String kind = call.getString("kind", "data");
        String json = call.getString("json", "{}");
        if (modId == null || modId.isEmpty()) {
            call.reject("modId is required");
            return;
        }
        try {
            FoliaNodeRuntime.writeModData(getContext(), modId, kind == null ? "data" : kind, json);
            JSObject result = new JSObject();
            result.put("ok", true);
            call.resolve(result);
        } catch (Exception failure) {
            call.reject(failure.getMessage() == null ? "write failed" : failure.getMessage(), failure);
        }
    }

    @PluginMethod
    public void pushRuntimeSnapshot(PluginCall call) {
        String json = call.getString("json", "{}");
        try {
            FoliaNodeRuntime.writeRuntimeSnapshot(getContext(), json);
            JSObject result = new JSObject();
            result.put("ok", true);
            call.resolve(result);
        } catch (Exception failure) {
            call.reject(failure.getMessage() == null ? "snapshot write failed" : failure.getMessage(), failure);
        }
    }

    @PluginMethod
    public void modStates(PluginCall call) {
        JSObject result = new JSObject();
        result.put("json", FoliaNodeRuntime.readRuntimeState(getContext()));
        call.resolve(result);
    }
}
