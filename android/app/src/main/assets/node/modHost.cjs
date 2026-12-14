'use strict';

const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { extractAsar } = require('./asarExtract.cjs');
const { createCompat } = require('./compat.cjs');

const MODS_DIR = process.env.FOLIA_MODS_DIR || '';
const DATA_DIR = process.env.FOLIA_DATA_DIR || '';
const PORT_FILE = path.join(DATA_DIR, 'node-port');
const LOG_FILE = path.join(DATA_DIR, 'node.log');
const STATE_FILE = path.join(DATA_DIR, 'mods-state.json');
const HOST_FILE = path.join(DATA_DIR, 'host.json');
const MAX_EVENTS = 500;
const MAX_BODY = 4 * 1024 * 1024;

let sequence = 0;
let nodePort = 0;
const events = [];
const loaded = new Map();
const rpcHandlers = new Map();
const diagnostics = new Map();
const compat = createCompat({
    dataDir: DATA_DIR,
    filesDir: process.env.FOLIA_FILES_DIR || DATA_DIR,
    cacheDir: process.env.FOLIA_CACHE_DIR || path.join(DATA_DIR, 'cache'),
    getPort: () => nodePort,
    log: (level, message, details) => appendLog(level, message, details),
});
compat.installElectronShim();

const appendLog = (level, message, details) => {
    try {
        fs.mkdirSync(DATA_DIR, { recursive: true });
        const line = `${new Date().toISOString()} ${level} ${message}${details === undefined ? '' : ` ${safeJson(details)}`}\n`;
        fs.appendFileSync(LOG_FILE, line);
    } catch {
        // Logging must never take the host down.
    }
};

const safeJson = (value) => {
    try {
        return JSON.stringify(value);
    } catch {
        return String(value);
    }
};

const pushEvent = (modId, name, payload) => {
    sequence += 1;
    events.push({ seq: sequence, modId, name, json: safeJson(payload) });
    if (events.length > MAX_EVENTS) events.splice(0, events.length - MAX_EVENTS);
};

const APP_VERSION = compat.hostInfo.version;
const APP_LOCALE = compat.hostInfo.locale;

const readJson = (file, fallback) => {
    try {
        return JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch {
        return fallback;
    }
};

const writeJson = (file, value) => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(value));
};

const findManifest = (dir) => {
    const direct = path.join(dir, 'mod.json');
    if (fs.existsSync(direct)) return direct;
    for (const child of fs.readdirSync(dir, { withFileTypes: true })) {
        if (!child.isDirectory()) continue;
        const nested = path.join(dir, child.name, 'mod.json');
        if (fs.existsSync(nested)) return nested;
    }
    return null;
};

const scanMods = () => {
    if (!MODS_DIR || !fs.existsSync(MODS_DIR)) return [];
    const result = [];
    for (const entry of fs.readdirSync(MODS_DIR, { withFileTypes: true })) {
        if (!entry.isDirectory()) continue;
        const dir = path.join(MODS_DIR, entry.name);
        const manifestFile = findManifest(dir);
        if (!manifestFile) continue;
        const manifest = readJson(manifestFile, null);
        if (!manifest || typeof manifest.id !== 'string') continue;
        result.push({
            id: manifest.id,
            dir: entry.name,
            manifest,
            main: typeof manifest.main === 'string' ? manifest.main : null,
            enabled: true,
        });
    }
    return result;
};

const readMods = () => {
    const state = readJson(STATE_FILE, null);
    if (state && Array.isArray(state.mods)) {
        return state.mods
            .filter((entry) => entry && typeof entry.id === 'string' && typeof entry.dir === 'string')
            .map((entry) => ({
                ...entry,
                manifest: entry.manifest && typeof entry.manifest === 'object'
                    ? entry.manifest
                    : readJson(path.join(MODS_DIR, entry.dir, 'mod.json'), null),
                main: typeof entry.main === 'string' ? entry.main : null,
                enabled: entry.enabled === true,
            }))
            .filter((entry) => entry.manifest && typeof entry.manifest.id === 'string');
    }
    return scanMods();
};

const purgeCache = (dir) => {
    const prefix = path.resolve(dir) + path.sep;
    for (const key of Object.keys(require.cache)) {
        if (key.startsWith(prefix)) delete require.cache[key];
    }
};

const removeTree = (dir) => {
    try {
        fs.rmSync(dir, { recursive: true, force: true });
    } catch (error) {
        appendLog('warn', `could not remove ${dir}`, String(error));
    }
};

/**
 * Electron reads deps.<hash>.asar through its patched fs. Android's Node has no asar support,
 * so the archive is unpacked once and the CJS entries are pointed at the extracted directory.
 */
const prepareDependencies = (dir) => {
    let names;
    try {
        names = fs.readdirSync(dir).filter((name) => /^deps\..+\.asar$/.test(name));
    } catch {
        return;
    }
    if (names.length === 0) return;
    const asarName = names[0];
    const depsDir = path.join(dir, 'deps');
    const marker = path.join(depsDir, '.folia-asar');
    try {
        if (fs.existsSync(marker) && fs.readFileSync(marker, 'utf8') === asarName) {
            rewriteAsarReferences(dir, asarName);
            patchUnicodePropertyEscapes(depsDir);
            return;
        }
        removeTree(depsDir);
        appendLog('info', `unpacking ${asarName}`);
        const result = extractAsar(path.join(dir, asarName), depsDir);
        fs.writeFileSync(marker, asarName);
        appendLog('info', `unpacked ${asarName}`, result);
    } catch (error) {
        appendLog('error', `could not unpack ${asarName}`, String(error));
        throw error;
    }
    rewriteAsarReferences(dir, asarName);
    patchUnicodePropertyEscapes(depsDir);
};

/**
 * 安卓的 libnode 构建不带 Unicode 属性数据，`/\\p{ID_Start}/u` 这类正则在模块顶层编译就会抛
 * “Invalid property name in character class”。`path-to-regexp` 正因此在加载时崩掉，连带整包
 * NeteaseCloudMusicApi 起不来。这里只对解包出来的 path-to-regexp 副本做等价替换（ASCII+拉丁扩展
 * 的范围已覆盖路由参数名），模组原始 asar 不动。
 */
const patchUnicodePropertyEscapes = (depsDir) => {
    const rewrite = (file) => {
        try {
            const text = fs.readFileSync(file, 'utf8');
            if (!text.includes('\\p{ID_Start}') && !text.includes('\\p{ID_Continue}')) return;
            const next = text
                .split('\\p{ID_Start}').join('A-Za-z\\u00A0-\\uFFFF')
                .split('\\p{ID_Continue}').join('0-9A-Za-z_\\u00A0-\\uFFFF');
            if (next !== text) {
                fs.writeFileSync(file, next);
                appendLog('info', `patched unicode property escapes in ${path.relative(depsDir, file)}`);
            }
        } catch (error) {
            appendLog('warn', `could not patch ${file}`, String(error));
        }
    };
    const walk = (current) => {
        let entries;
        try {
            entries = fs.readdirSync(current, { withFileTypes: true });
        } catch {
            return;
        }
        for (const entry of entries) {
            const full = path.join(current, entry.name);
            if (entry.isDirectory()) {
                walk(full);
            } else if (/\.(cjs|mjs|js)$/.test(entry.name) && full.includes('path-to-regexp')) {
                rewrite(full);
            }
        }
    };
    walk(depsDir);
};

const rewriteAsarReferences = (dir, asarName) => {
    for (const name of fs.readdirSync(dir)) {
        if (!name.endsWith('.cjs')) continue;
        const file = path.join(dir, name);
        try {
            const text = fs.readFileSync(file, 'utf8');
            if (!text.includes(asarName)) continue;
            fs.writeFileSync(file, text.split(asarName).join('deps'));
            appendLog('info', `rewrote ${name} for ${asarName}`);
        } catch (error) {
            appendLog('warn', `could not rewrite ${name}`, String(error));
        }
    }
};

const createStorage = (modId) => {
    const file = path.join(DATA_DIR, 'mods-data', modId, 'data.json');
    const read = () => readJson(file, {});
    const write = (value) => writeJson(file, value);
    return {
        get: async (key) => read()[key],
        set: async (key, value) => {
            if (typeof key !== 'string' || !key) throw new Error('storage key is required');
            const data = read();
            data[key] = value;
            write(data);
        },
        has: async (key) => Object.prototype.hasOwnProperty.call(read(), key),
        delete: async (key) => {
            const data = read();
            delete data[key];
            write(data);
        },
        keys: async () => Object.keys(read()),
        paths: {
            data: path.join(DATA_DIR, 'mods-data', modId, 'files'),
            cache: path.join(DATA_DIR, 'mods-cache', modId),
        },
    };
};

const createSecrets = (modId) => {
    const file = path.join(DATA_DIR, 'mods-data', modId, 'secrets.json');
    const read = () => readJson(file, {});
    return {
        get: async (key) => read()[key] ?? null,
        has: async (key) => Boolean(read()[key]),
        set: async (key, value) => {
            const data = read();
            if (typeof value === 'string' && value) data[key] = value;
            else delete data[key];
            writeJson(file, data);
        },
        subscribe: () => () => {},
    };
};

const createApi = (manifest, dir) => {
    const modId = manifest.id;
    const dataPaths = {
        data: path.join(DATA_DIR, 'mods-data', modId, 'files'),
        cache: path.join(DATA_DIR, 'mods-cache', modId),
    };
    fs.mkdirSync(dataPaths.data, { recursive: true });
    fs.mkdirSync(dataPaths.cache, { recursive: true });
    const disposers = [];
    const beforeUnload = [];
    const beforeQuit = [];
    const handlers = new Map();
    rpcHandlers.set(modId, handlers);

    const api = {
        manifest: Object.freeze(manifest),
        host: Object.freeze({
            folium: Object.freeze({ major: 2, minor: 2 }),
            folia: APP_VERSION,
            locale: APP_LOCALE,
        }),
        log: Object.freeze({
            info: (message, details) => appendLog('info', `[${modId}] ${message}`, details),
            warn: (message, details) => appendLog('warn', `[${modId}] ${message}`, details),
            error: (message, details) => appendLog('error', `[${modId}] ${message}`, details),
            debug: (message, details) => appendLog('debug', `[${modId}] ${message}`, details),
        }),
        storage: createStorage(modId),
        secrets: createSecrets(modId),
        paths: {
            documents: process.env.FOLIA_DOCUMENTS_DIR,
            downloads: process.env.FOLIA_DOWNLOADS_DIR,
            music: process.env.FOLIA_MUSIC_DIR,
            videos: process.env.FOLIA_VIDEOS_DIR,
            legacy: () => dataPaths.data,
        },
        onDispose: (disposer) => {
            if (typeof disposer === 'function') disposers.push(disposer);
        },
        runtime: Object.freeze({
            getSnapshot: () => compat.getRuntimeSnapshot(),
            onChange: () => () => {},
        }),
        rpc: Object.freeze({
            handle: (name, handler) => {
                if (typeof name !== 'string' || !/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(name)) {
                    throw new Error('rpc.handle requires a valid name');
                }
                if (typeof handler !== 'function') throw new TypeError('rpc.handle requires a function');
                if (handlers.has(name)) throw new Error(`duplicate rpc handler "${name}"`);
                handlers.set(name, handler);
            },
            send: (name, payload) => {
                if (typeof name !== 'string' || !/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(name)) {
                    throw new Error('rpc.send requires a valid name');
                }
                pushEvent(modId, name, payload);
            },
        }),
        render: Object.freeze({
            exportVideo: async () => ({ ok: false, error: 'export-unsupported-platform' }),
            request: async () => {
                throw new Error('render-unavailable-on-android');
            },
        }),
        net: compat.net,
        legacy: Object.freeze({
            store: compat.legacyStore(manifest),
        }),
        seal: compat.seal,
        cache: Object.freeze({
            dir: () => {
                fs.mkdirSync(dataPaths.cache, { recursive: true });
                return dataPaths.cache;
            },
            requestPrune: () => {},
            provideEntries: () => () => {},
            legacyDir: () => dataPaths.cache,
        }),
        media: compat.media(modId),
        windows: Object.freeze({
            hidden: () => {
                throw new Error('windows-hidden-unavailable-on-android');
            },
            mainWindowPresent: () => true,
            onMainWindowChanged: (listener) => {
                if (typeof listener === 'function') queueMicrotask(() => listener(true));
                return () => {};
            },
            hasMainWindow: () => true,
            open: async () => {
                throw new Error('windows-unavailable-on-android');
            },
        }),
        shell: Object.freeze({
            openExternal: async () => {
                throw new Error('shell-unavailable-on-android');
            },
        }),
        dialog: Object.freeze({
            pickFile: async () => null,
        }),
        native: Object.freeze({
            path: () => {
                throw new Error('native-unavailable-on-android');
            },
            load: () => {
                throw new Error('native-unavailable-on-android');
            },
        }),
        diagnostics: Object.freeze({
            register: (sourceId, backend) => {
                if (typeof sourceId !== 'string' || !sourceId) throw new Error('diagnostics.register requires a source id');
                if (!backend || typeof backend.getDiagnostics !== 'function') {
                    throw new Error('diagnostics.register requires getDiagnostics()');
                }
                diagnostics.set(`${modId}:${sourceId}`, backend);
                return () => diagnostics.delete(`${modId}:${sourceId}`);
            },
            snapshot: async (sourceId) => {
                const backend = diagnostics.get(`${modId}:${sourceId}`);
                if (!backend) return {};
                return backend.getDiagnostics();
            },
            selfCheck: async (sourceId) => {
                const backend = diagnostics.get(`${modId}:${sourceId}`);
                const startedAt = Date.now();
                const status = typeof backend?.getStatus === 'function' ? backend.getStatus() : null;
                return {
                    runtime: 'node',
                    startedAt,
                    durationMs: Date.now() - startedAt,
                    backend: {
                        status: status?.status ?? 'unknown',
                        port: status?.port ?? null,
                        error: status?.error ?? null,
                        probe: null,
                    },
                    proxy: null,
                    hosts: Array.isArray(backend?.selfCheckHosts) ? backend.selfCheckHosts : [],
                };
            },
        }),
        reportError: (error, where) => {
            appendLog('error', `[${modId}] ${where || 'error'}: ${error instanceof Error ? error.message : String(error)}`);
        },
        onBeforeUnload: (handler) => {
            if (typeof handler === 'function') beforeUnload.push(handler);
            return () => {
                const index = beforeUnload.indexOf(handler);
                if (index >= 0) beforeUnload.splice(index, 1);
            };
        },
        onBeforeQuit: (handler) => {
            if (typeof handler === 'function') beforeQuit.push(handler);
            return () => {
                const index = beforeQuit.indexOf(handler);
                if (index >= 0) beforeQuit.splice(index, 1);
            };
        },
        onPlayersOrphaned: () => () => {},
        lifecycle: Object.freeze({
            onActivate: () => () => {},
            onDeactivate: () => () => {},
            onBeforeUnload: (handler) => {
                if (typeof handler === 'function') beforeUnload.push(handler);
                return () => {
                    const index = beforeUnload.indexOf(handler);
                    if (index >= 0) beforeUnload.splice(index, 1);
                };
            },
            onBeforeQuit: (handler) => {
                if (typeof handler === 'function') beforeQuit.push(handler);
                return () => {
                    const index = beforeQuit.indexOf(handler);
                    if (index >= 0) beforeQuit.splice(index, 1);
                };
            },
            onPlayersOrphaned: () => () => {},
        }),
    };
    return { api, disposers, beforeUnload, beforeQuit };
};

const loadMod = async (entry) => {
    const modId = entry.id;
    const dir = path.join(MODS_DIR, entry.dir);
    const manifest = entry.manifest;
    if (!manifest.main) return;
    prepareDependencies(dir);
    purgeCache(dir);
    const mainPath = path.join(dir, manifest.main);
    let factory;
    if (mainPath.endsWith('.mjs')) {
        const module = await import(pathToFileURL(mainPath).href);
        factory = module.default;
    } else {
        factory = require(mainPath);
    }
    if (typeof factory !== 'function') {
        throw new Error(`mod main must export a function, got ${typeof factory}`);
    }
    const runtime = createApi(manifest, dir);
    const result = factory(runtime.api);
    if (result && typeof result.then === 'function') {
        const resolved = await result;
        if (typeof resolved === 'function') runtime.disposers.push(resolved);
    } else if (typeof result === 'function') {
        runtime.disposers.push(result);
    }
    loaded.set(modId, { dir, runtime });
    appendLog('info', `[${modId}] main loaded`);
};

const unloadMod = async (modId) => {
    const record = loaded.get(modId);
    if (!record) return;
    loaded.delete(modId);
    for (const handler of record.runtime.beforeUnload) {
        try {
            await handler();
        } catch (error) {
            appendLog('warn', `[${modId}] onBeforeUnload failed`, String(error));
        }
    }
    for (const handler of record.runtime.beforeQuit) {
        try {
            await handler();
        } catch (error) {
            appendLog('warn', `[${modId}] onBeforeQuit failed`, String(error));
        }
    }
    for (const disposer of record.runtime.disposers.reverse()) {
        try {
            await disposer();
        } catch (error) {
            appendLog('warn', `[${modId}] disposer failed`, String(error));
        }
    }
    rpcHandlers.delete(modId);
    compat.removeMedia(modId);
    appendLog('info', `[${modId}] main unloaded`);
};

const syncMods = async () => {
    const wanted = new Map();
    for (const entry of readMods()) {
        if (entry.enabled === true && entry.main) wanted.set(entry.id, entry);
    }
    for (const modId of [...loaded.keys()]) {
        if (!wanted.has(modId)) await unloadMod(modId);
    }
    const results = [];
    for (const [modId, entry] of wanted) {
        if (loaded.has(modId)) {
            results.push({ id: modId, loaded: true });
            continue;
        }
        try {
            await loadMod(entry);
            results.push({ id: modId, loaded: true });
        } catch (error) {
            appendLog('error', `[${modId}] main failed`, String(error));
            results.push({ id: modId, loaded: false, error: String(error) });
        }
    }
    writeJson(path.join(DATA_DIR, 'mods-runtime.json'), {
        capturedAt: Date.now(),
        results,
    });
    return results;
};

const readBody = (req) => new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
        size += chunk.length;
        if (size > MAX_BODY) {
            reject(new Error('request body is too large'));
            req.destroy();
            return;
        }
        chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
});

const json = (res, status, value) => {
    const body = safeJson(value);
    res.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
    res.end(body);
};

const handleRpc = async (req, res) => {
    let message;
    try {
        message = JSON.parse(await readBody(req));
    } catch (error) {
        json(res, 400, { ok: false, error: `bad request: ${error.message}` });
        return;
    }
    const modId = typeof message?.modId === 'string' ? message.modId : '';
    const name = typeof message?.name === 'string' ? message.name : '';
    const args = Array.isArray(message?.args) ? message.args : [];
    const handler = rpcHandlers.get(modId)?.get(name);
    if (!handler) {
        json(res, 200, { ok: false, error: 'rpc-not-found' });
        return;
    }
    try {
        const result = await handler(...args);
        json(res, 200, { ok: true, result });
    } catch (error) {
        json(res, 200, { ok: false, error: error instanceof Error ? error.message : String(error) });
    }
};

const createServer = () => http.createServer((req, res) => {
    const url = new URL(req.url || '/', 'http://127.0.0.1');
    if (req.method === 'GET' && url.pathname === '/health') {
        json(res, 200, {
            ok: true,
            version: process.version,
            app: APP_VERSION,
            mods: [...loaded.keys()],
            errors: readJson(path.join(DATA_DIR, 'mods-runtime.json'), null)?.results ?? [],
        });
        return;
    }
    if (url.pathname.startsWith('/mod-media/')) {
        void compat.handleMediaRequest(req, res, url);
        return;
    }
    if (req.method === 'POST' && url.pathname === '/rpc') {
        void handleRpc(req, res);
        return;
    }
    if (req.method === 'GET' && url.pathname === '/events') {
        const since = Number(url.searchParams.get('since') || 0);
        const answer = events.filter((event) => event.seq > since);
        json(res, 200, { events: answer, next: sequence });
        return;
    }
    if (req.method === 'POST' && url.pathname === '/reload') {
        void syncMods()
            .then((mods) => json(res, 200, { ok: true, mods }))
            .catch((error) => json(res, 500, { ok: false, error: String(error) }));
        return;
    }
    json(res, 404, { ok: false, error: 'not-found' });
});

const start = async () => {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    try {
        fs.unlinkSync(PORT_FILE);
    } catch {
        // No stale port file.
    }
    const server = createServer();
    await new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(0, '127.0.0.1', resolve);
    });
    const address = server.address();
    const port = address && typeof address === 'object' ? address.port : 0;
    nodePort = port;
    fs.writeFileSync(PORT_FILE, String(port));
    await syncMods();
    appendLog('info', `node host listening on 127.0.0.1:${port} (${process.version})`);
};

process.on('uncaughtException', (error) => {
    appendLog('error', 'uncaught exception', error instanceof Error ? error.stack || error.message : String(error));
});
process.on('unhandledRejection', (error) => {
    appendLog('error', 'unhandled rejection', error instanceof Error ? error.stack || error.message : String(error));
});

module.exports = { start, syncMods };
