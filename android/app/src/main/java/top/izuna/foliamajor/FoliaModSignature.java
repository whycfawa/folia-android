package top.izuna.foliamajor;

import android.util.Base64;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.security.KeyFactory;
import java.security.MessageDigest;
import java.security.PublicKey;
import java.security.Signature;
import java.security.spec.X509EncodedKeySpec;
import java.text.ParsePosition;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.TimeZone;

/** Folium 模组签名校验（Android 版，规则对齐 electron/modSystem/modSignature.cjs）。 */
final class FoliaModSignature {
    private static final String SIGNATURE_FILE = "folium.sig.json";
    private static final String SIGNATURE_FORMAT = "folium-signature";
    private static final int SIGNATURE_VERSION = 1;
    private static final int SIGNATURE_FILE_MAX_BYTES = 16 * 1024;
    private static final int MAX_FILES = 2000;
    private static final long MAX_TOTAL_BYTES = 96L * 1024 * 1024;
    private static final Set<String> IGNORED_FILE_NAMES = new HashSet<>(Arrays.asList(
            ".DS_Store", "Thumbs.db", "desktop.ini"));

    private static final FoliaTrustedKey[] KEYS = {
            new FoliaTrustedKey(
                    "folium-2026-1", "Folium official", null, false,
                    "MCowBQYDK2VwAyEAdDmFP2b+M1A+k9FBfXIBnvR6oLigIcdnzrT7f3y3qG8="),
            new FoliaTrustedKey(
                    "folium-ci-2026-1", "Folium CI", null, false,
                    "MCowBQYDK2VwAyEAGPmeaeLIYT85HunWM2xF1z62NeqmOh4BNpe4A2Xq5QI="),
            new FoliaTrustedKey(
                    "folium-beta-2026-1", "Folium beta", "beta", false,
                    "MCowBQYDK2VwAyEAc3GMZYbzgEutSSRqB5EPPVtvCvrC+Q8xdcjwmZPEc34="),
    };

    private FoliaModSignature() {}

    /** 完整模组目录的内容摘要，供客户端 ES 模块 URL 版本化；失败时返回 null。 */
    static String computeModDigest(File dir) {
        try {
            List<FileEntry> entries = collectFiles(dir, false);
            MessageDigest hash = MessageDigest.getInstance("SHA-256");
            for (FileEntry entry : entries) {
                hash.update(entry.relative.getBytes(StandardCharsets.UTF_8));
                hash.update(new byte[]{0});
                hash.update(readAllBytes(entry.file));
                hash.update(new byte[]{0});
            }
            return "sha256:" + hex(hash.digest());
        } catch (Exception error) {
            return null;
        }
    }

    /** 与桌面版一致的签名摘要（忽略签名文件与系统垃圾文件）。 */
    static String computeSignedDigest(File dir) {
        try {
            List<FileEntry> entries = collectFiles(dir, true);
            return "sha256:" + sha256Hex(readAllBytes(entries));
        } catch (Exception error) {
            return null;
        }
    }

    /** 返回界面需要的签名状态字段；没有签名文件时是 unsigned。 */
    static JSONObject verify(File dir, JSONObject manifest) {
        JSONObject base = signature("unsigned", null, null, null, null);
        File file = new File(dir, SIGNATURE_FILE);
        if (!file.isFile()) return base;
        if (file.length() > SIGNATURE_FILE_MAX_BYTES) return signature("invalid", "malformed", null, null, null);
        try {
            JSONObject record = new JSONObject(new String(readAllBytes(file), StandardCharsets.UTF_8));
            String format = record.optString("format", "");
            int version = record.optInt("version", -1);
            String modId = record.optString("modId", "");
            String modVersion = record.optString("modVersion", "");
            String digest = record.optString("digest", "");
            String keyId = record.optString("keyId", "");
            String signedAt = record.optString("signedAt", "");
            String encoded = record.optString("signature", "");
            if (!SIGNATURE_FORMAT.equals(format) || version != SIGNATURE_VERSION
                    || !singleLine(modId, 64) || !modId.matches("[a-z0-9][a-z0-9-]*")
                    || !singleLine(modVersion, 64)
                    || !singleLine(digest, 80) || !digest.matches("sha256:[0-9a-f]{64}")
                    || !singleLine(keyId, 64) || !keyId.matches("[a-z0-9][a-z0-9.-]{0,63}")
                    || !singleLine(signedAt, 64) || !parseableDate(signedAt)
                    || !singleLine(encoded, 200)) {
                return signature("invalid", "malformed", null, null, signedAt,
                        "shape: format=" + detailSafe(format) + " version=" + version
                                + " modId=" + detailSafe(modId) + " manifestId=" + detailSafe(manifest.optString("id", ""))
                                + " modVersion=" + detailSafe(modVersion) + " manifestVersion=" + detailSafe(manifest.optString("version", ""))
                                + " signedAt=" + detailSafe(signedAt)
                                + " digest=" + detailSafe(digest) + " keyId=" + detailSafe(keyId) + " sigLen=" + encoded.length());
            }
            JSONObject withKey = signature("invalid", null, keyId, null, signedAt);
            FoliaTrustedKey key = findKey(keyId);
            if (key == null) return withKey.put("reason", "unknown-key").put("detail", "keyId=" + keyId + " is not in the host trust store");
            if (key.revoked) return withKey.put("reason", "revoked-key").put("keyLabel", key.label);
            if (manifest == null || !modId.equals(manifest.optString("id", ""))
                    || !modVersion.equals(manifest.optString("version", ""))) {
                return withKey.put("reason", "mod-mismatch").put("keyLabel", key.label)
                        .put("detail", "signature=" + modId + "@" + modVersion
                                + " manifest=" + (manifest == null ? "(none)" : manifest.optString("id", "") + "@" + manifest.optString("version", "")));
            }
            String message = String.join("\n", Arrays.asList(
                    SIGNATURE_FORMAT + "/" + SIGNATURE_VERSION,
                    "modId=" + modId,
                    "modVersion=" + modVersion,
                    "digest=" + digest,
                    "keyId=" + keyId,
                    "signedAt=" + signedAt,
                    ""));
            if (!verifyEd25519(key.publicKey, message, encoded)) {
                return withKey.put("reason", "bad-signature").put("keyLabel", key.label)
                        .put("detail", "Ed25519 verification failed for keyId=" + keyId);
            }
            String actual = computeSignedDigest(dir);
            if (actual == null) return withKey.put("reason", "unverifiable").put("keyLabel", key.label)
                    .put("detail", "signed digest could not be computed from the installed files");
            if (!actual.equals(digest)) return withKey.put("reason", "digest-mismatch").put("keyLabel", key.label)
                    .put("detail", "expected=" + digest + " actual=" + actual);
            String status = "beta".equals(key.channel) ? "beta" : "verified";
            return signature(status, null, keyId, key.label, signedAt);
        } catch (Exception error) {
            return signature("invalid", "malformed", null, null, null,
                    "exception: " + error.getClass().getSimpleName() + ": " + error.getMessage());
        }
    }

    private static JSONObject signature(String status, String reason, String keyId, String keyLabel, String signedAt) {
        return signature(status, reason, keyId, keyLabel, signedAt, null);
    }

    private static JSONObject signature(String status, String reason, String keyId, String keyLabel, String signedAt,
                                        String detail) {
        try {
            JSONObject result = new JSONObject();
            result.put("status", status);
            result.put("reason", reason);
            result.put("keyId", keyId);
            result.put("keyLabel", keyLabel);
            result.put("signedAt", signedAt);
            if (detail != null) result.put("detail", detail);
            return result;
        } catch (Exception error) {
            throw new IllegalStateException("could not build signature result", error);
        }
    }

    private static FoliaTrustedKey findKey(String keyId) {
        for (FoliaTrustedKey key : KEYS) {
            if (key.keyId.equals(keyId)) return key;
        }
        return null;
    }

    private static boolean verifyEd25519(String derBase64, String message, String signatureBase64) {
        try {
            byte[] der = Base64.decode(derBase64, Base64.NO_WRAP);
            PublicKey publicKey = KeyFactory.getInstance("Ed25519").generatePublic(new X509EncodedKeySpec(der));
            Signature verifier = Signature.getInstance("Ed25519");
            verifier.initVerify(publicKey);
            verifier.update(message.getBytes(StandardCharsets.UTF_8));
            return verifier.verify(Base64.decode(signatureBase64, Base64.NO_WRAP));
        } catch (Exception error) {
            return false;
        }
    }

    private static boolean singleLine(String value, int maxLength) {
        return value != null && !value.isEmpty() && value.length() <= maxLength
                && !value.contains("\r") && !value.contains("\n");
    }

    /**
     * detail 只用于人看诊断：把控制字符（含换行）换成空格并截断，避免模组 .signature 里的
     * 构造字段往诊断报告的某一行里注入伪造内容。
     */
    private static String detailSafe(String value) {
        if (value == null) return "";
        String cleaned = value.replaceAll("\\p{Cntrl}", " ");
        return cleaned.length() > 200 ? cleaned.substring(0, 200) + "…" : cleaned;
    }

    private static boolean parseableDate(String value) {
        // minSdk 24：不能用 java.time（API 26+，且未开启 core library desugaring）。
        // 签名工具固定写入 new Date().toISOString()，按这两种 ISO 形态严格解析即可。
        String[] patterns = {
                "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'",
                "yyyy-MM-dd'T'HH:mm:ss'Z'",
        };
        for (String pattern : patterns) {
            SimpleDateFormat format = new SimpleDateFormat(pattern, Locale.US);
            format.setLenient(false);
            format.setTimeZone(TimeZone.getTimeZone("UTC"));
            ParsePosition position = new ParsePosition(0);
            java.util.Date parsed = format.parse(value, position);
            if (parsed != null && position.getIndex() == value.length()) return true;
        }
        return false;
    }

    private static List<FileEntry> collectFiles(File dir, boolean forSignature) throws IOException {
        List<FileEntry> entries = new ArrayList<>();
        long[] total = {0};
        walk(dir, "", forSignature, entries, total);
        entries.sort(Comparator.comparing(entry -> entry.relative));
        return entries;
    }

    private static void walk(File dir, String prefix, boolean forSignature,
                             List<FileEntry> entries, long[] total) throws IOException {
        File[] children = dir.listFiles();
        if (children == null) throw new IOException("could not read " + dir);
        Arrays.sort(children, Comparator.comparing(File::getName));
        for (File child : children) {
            String name = child.getName();
            String relative = prefix.isEmpty() ? name : prefix + "/" + name;
            if (child.isDirectory()) {
                walk(child, relative, forSignature, entries, total);
                continue;
            }
            if (!child.isFile()) throw new IOException("special file " + relative);
            if (forSignature && (IGNORED_FILE_NAMES.contains(name) || SIGNATURE_FILE.equals(relative))) continue;
            total[0] += child.length();
            entries.add(new FileEntry(relative, child));
            if (entries.size() > MAX_FILES || total[0] > MAX_TOTAL_BYTES) {
                throw new IOException("mod tree is too large");
            }
        }
    }

    private static String sha256Hex(File file) throws IOException {
        MessageDigest digest = sha256Digest();
        try (InputStream input = new FileInputStream(file)) {
            byte[] buffer = new byte[64 * 1024];
            int read;
            while ((read = input.read(buffer)) > 0) digest.update(buffer, 0, read);
        }
        return hex(digest.digest());
    }

    private static String sha256Hex(byte[] bytes) throws IOException {
        return hex(sha256Digest().digest(bytes));
    }

    private static MessageDigest sha256Digest() throws IOException {
        try {
            return MessageDigest.getInstance("SHA-256");
        } catch (java.security.NoSuchAlgorithmException error) {
            throw new IOException("SHA-256 is unavailable", error);
        }
    }

    private static String hex(byte[] bytes) {
        StringBuilder result = new StringBuilder(bytes.length * 2);
        for (byte value : bytes) result.append(String.format(Locale.US, "%02x", value));
        return result.toString();
    }

    private static byte[] readAllBytes(File file) throws IOException {
        try (InputStream input = new FileInputStream(file); ByteArrayOutputStream output = new ByteArrayOutputStream()) {
            byte[] buffer = new byte[64 * 1024];
            int read;
            while ((read = input.read(buffer)) > 0) output.write(buffer, 0, read);
            return output.toByteArray();
        }
    }

    private static byte[] readAllBytes(List<FileEntry> entries) throws IOException {
        ByteArrayOutputStream output = new ByteArrayOutputStream();
        for (FileEntry entry : entries) {
            output.write(sha256Hex(entry.file).getBytes(StandardCharsets.UTF_8));
            output.write(' ');
            output.write(entry.relative.getBytes(StandardCharsets.UTF_8));
            output.write('\n');
        }
        return output.toByteArray();
    }

    private static final class FileEntry {
        final String relative;
        final File file;

        FileEntry(String relative, File file) {
            this.relative = relative;
            this.file = file;
        }
    }

    private static final class FoliaTrustedKey {
        final String keyId;
        final String label;
        final String channel;
        final boolean revoked;
        final String publicKey;

        FoliaTrustedKey(String keyId, String label, String channel, boolean revoked, String publicKey) {
            this.keyId = keyId;
            this.label = label;
            this.channel = channel;
            this.revoked = revoked;
            this.publicKey = publicKey;
        }
    }
}
