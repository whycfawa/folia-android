'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const http = require('node:http');
const https = require('node:https');
const path = require('node:path');
const { EventEmitter } = require('node:events');
const Module = require('node:module');

// Compatibility layer for Folium 2 main entries on Android.
//
// Electron is not present here. This file gives mods the parts of the contract
// they actually use (sessions, legacy stores, seal, media rules, local media
// streams, runtime snapshots) with Android-backed implementations. It never
// patches a mod's own files.

const HOST_PATTERN = /^(\*\.)?[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/;
const MEDIA_NAME_PATTERN = /^[a-z0-9][a-z0-9-]{0,63}$/;
const MAX_MEDIA_URLS = 2048;
const DEFAULT_RESOURCE_TYPES = Object.freeze(['media', 'xhr', 'image']);
const READ_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);
const MEDIA_TOKEN = crypto.randomBytes(18).toString('hex');

const safeJson = (value) => {
    try {
        return JSON.stringify(value);
    } catch {
        return String(value);
    }
};

const readJson = (file, fallback) => {
    try {
        return JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch {
        return fallback;
    }
};

const writeJson = (file, value) => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const temp = `${file}.${process.pid}.tmp`;
    fs.writeFileSync(temp, JSON.stringify(value));
    try {
        fs.renameSync(temp, file);
    } catch {
        try {
            fs.unlinkSync(file);
        } catch {
            // Nothing left to remove.
        }
        fs.renameSync(temp, file);
    }
};

const normalizeUrl = (value) => {
    try {
        const url = new URL(String(value));
        if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) return null;
        url.hash = '';
        return url.href;
    } catch {
        return null;
    }
};

const hostMatches = (pattern, hostname) => (
    pattern.startsWith('*.')
        ? hostname === pattern.slice(2) || hostname.endsWith(pattern.slice(1))
        : hostname === pattern
);

const parseRange = (header, size) => {
    if (typeof header !== 'string' || !header.trim()) return null;
    const match = /^bytes=(\d*)-(\d*)$/i.exec(header.trim());
    if (!match) return null;
    const total = Number(size);
    if (!Number.isFinite(total) || total < 0) return null;
    const rawStart = match[1];
    const rawEnd = match[2];
    if (!rawStart && !rawEnd) return null;
    let start;
    let end;
    if (!rawStart) {
        const suffix = Number(rawEnd);
        if (!Number.isFinite(suffix) || suffix <= 0) return 'unsatisfiable';
        start = Math.max(0, total - suffix);
        end = total - 1;
    } else {
        start = Number(rawStart);
        end = rawEnd ? Number(rawEnd) : total - 1;
        if (!Number.isFinite(start) || !Number.isFinite(end)) return null;
    }
    if (start >= total || start > end) return 'unsatisfiable';
    return { start, end: Math.min(end, total - 1) };
};

const partitionFile = (dir, partition) => {
    const hash = crypto.createHash('sha256').update(String(partition)).digest('hex').slice(0, 24);
    return path.join(dir, 'sessions', `${hash}.json`);
};

const createJar = (dataDir, partition) => {
    const file = partitionFile(dataDir, partition);
    let entries = readJson(file, null);
    if (!entries || typeof entries !== 'object') entries = {};

    const save = () => writeJson(file, entries);

    const hostOf = (value) => {
        try {
            return new URL(String(value)).hostname.toLowerCase();
        } catch {
            return '';
        }
    };

    const pathOf = (value) => {
        try {
            return new URL(String(value)).pathname || '/';
        } catch {
            return '/';
        }
    };

    const domainMatches = (cookieDomain, hostname) => {
        const domain = String(cookieDomain || '').replace(/^\./, '').toLowerCase();
        return Boolean(domain) && (hostname === domain || hostname.endsWith(`.${domain}`));
    };

    const store = (setCookie, url) => {
        if (!setCookie) return;
        const list = Array.isArray(setCookie) ? setCookie : [setCookie];
        const hostname = hostOf(url);
        if (!hostname) return;
        for (const raw of list) {
            if (typeof raw !== 'string') continue;
            const parts = raw.split(';');
            const pair = parts.shift() || '';
            const index = pair.indexOf('=');
            if (index <= 0) continue;
            const name = pair.slice(0, index).trim();
            const value = pair.slice(index + 1).trim();
            if (!name) continue;
            const attrs = {};
            for (const part of parts) {
                const at = part.indexOf('=');
                const key = (at < 0 ? part : part.slice(0, at)).trim().toLowerCase();
                if (key) attrs[key] = at < 0 ? '' : part.slice(at + 1).trim();
            }
            const domain = (attrs.domain || hostname).replace(/^\./, '').toLowerCase();
            const cookiePath = attrs.path || '/';
            const expires = attrs['max-age']
                ? Date.now() + Number(attrs['max-age']) * 1000
                : attrs.expires
                    ? Date.parse(attrs.expires)
                    : 0;
            const key = `${domain}|${cookiePath}|${name}`;
            entries[key] = {
                name,
                value,
                domain,
                path: cookiePath,
                expires: Number.isFinite(expires) ? expires : 0,
                secure: 'secure' in attrs,
                httpOnly: 'httponly' in attrs,
            };
        }
        save();
    };

    const header = (url) => {
        const hostname = hostOf(url);
        const requestPath = pathOf(url);
        if (!hostname) return '';
        const now = Date.now();
        const values = [];
        for (const [key, cookie] of Object.entries(entries)) {
            if (!cookie || typeof cookie.name !== 'string') continue;
            if (cookie.expires && cookie.expires <= now) {
                delete entries[key];
                continue;
            }
            if (!domainMatches(cookie.domain, hostname)) continue;
            if (cookie.path && !requestPath.startsWith(cookie.path)) continue;
            values.push(`${cookie.name}=${cookie.value}`);
        }
        if (values.length !== Object.keys(entries).length) save();
        return values.join('; ');
    };

    const set = (details) => {
        if (!details || typeof details.name !== 'string') return;
        const url = details.url || `https://${details.domain || 'localhost'}/`;
        const hostname = details.domain ? String(details.domain).replace(/^\./, '') : hostOf(url);
        if (!hostname || !details.name) return;
        const cookiePath = details.path || '/';
        const key = `${hostname}|${cookiePath}|${details.name}`;
        entries[key] = {
            name: details.name,
            value: String(details.value ?? ''),
            domain: hostname,
            path: cookiePath,
            expires: Number(details.expirationDate) > 0 ? Number(details.expirationDate) * 1000 : 0,
            secure: details.secure === true,
            httpOnly: details.httpOnly === true,
        };
        save();
    };

    const get = (filter = {}) => {
        const hostname = filter.url ? hostOf(filter.url) : String(filter.domain || '').replace(/^\./, '');
        return Object.values(entries).filter((cookie) => (
            cookie && typeof cookie.name === 'string'
            && (!filter.name || cookie.name === filter.name)
            && (!hostname || domainMatches(cookie.domain, hostname))
        ));
    };

    const remove = (url, name) => {
        const hostname = hostOf(url);
        for (const [key, cookie] of Object.entries(entries)) {
            if (!cookie) continue;
            if (name && cookie.name !== name) continue;
            if (hostname && !domainMatches(cookie.domain, hostname)) continue;
            delete entries[key];
        }
        save();
    };

    const clear = () => {
        entries = {};
        try {
            fs.rmSync(file, { force: true });
        } catch {
            // Already gone.
        }
    };

    return { header, store, set, get, remove, clear };
};

const createSeal = (dataDir) => {
    const keyFile = path.join(dataDir, 'seal.key');
    let key = null;
    const loadKey = () => {
        if (key) return key;
        try {
            const existing = fs.readFileSync(keyFile);
            if (existing.length === 32) {
                key = existing;
                return key;
            }
        } catch {
            // Create the key below.
        }
        key = crypto.randomBytes(32);
        fs.mkdirSync(path.dirname(keyFile), { recursive: true });
        fs.writeFileSync(keyFile, key, { mode: 0o600 });
        return key;
    };
    return Object.freeze({
        available: () => true,
        seal: (text) => {
            if (typeof text !== 'string') throw new TypeError('seal.seal requires a string');
            const iv = crypto.randomBytes(12);
            const cipher = crypto.createCipheriv('aes-256-gcm', loadKey(), iv);
            const encrypted = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]);
            return Buffer.concat([iv, cipher.getAuthTag(), encrypted]).toString('base64');
        },
        open: (sealed) => {
            if (typeof sealed !== 'string') throw new TypeError('seal.open requires a base64 string');
            const buffer = Buffer.from(sealed, 'base64');
            if (buffer.length < 29) throw new Error('seal: invalid sealed value');
            const iv = buffer.subarray(0, 12);
            const tag = buffer.subarray(12, 28);
            const body = buffer.subarray(28);
            const decipher = crypto.createDecipheriv('aes-256-gcm', loadKey(), iv);
            decipher.setAuthTag(tag);
            return Buffer.concat([decipher.update(body), decipher.final()]).toString('utf8');
        },
    });
};

const createLegacyStore = (dataDir, manifest) => {
    const file = path.join(dataDir, 'legacy-store.json');
    const claimed = new Set();
    for (const source of Array.isArray(manifest.sources) ? manifest.sources : []) {
        const keys = source && source.claims && Array.isArray(source.claims.storeKeys)
            ? source.claims.storeKeys
            : [];
        for (const key of keys) claimed.add(key);
    }
    const requireKey = (key) => {
        if (typeof key !== 'string' || !key) throw new Error('legacy.store key must be a string');
        if (claimed.size > 0 && !claimed.has(key)) throw new Error(`legacy-key-not-claimed:${key}`);
    };
    return Object.freeze({
        get: (key) => {
            requireKey(key);
            return readJson(file, {})[key];
        },
        set: (key, value) => {
            requireKey(key);
            const data = readJson(file, {});
            data[key] = value;
            writeJson(file, data);
        },
        has: (key) => {
            requireKey(key);
            return Object.prototype.hasOwnProperty.call(readJson(file, {}), key);
        },
        delete: (key) => {
            requireKey(key);
            const data = readJson(file, {});
            delete data[key];
            writeJson(file, data);
        },
    });
};

const createMediaRules = () => {
    const byMod = new Map();

    const allow = (modId, rule) => {
        if (!rule || typeof rule !== 'object') throw new TypeError('media.allow requires a rule object');
        const hosts = rule.hosts === undefined ? [] : rule.hosts;
        if (!Array.isArray(hosts) || !hosts.every((host) => typeof host === 'string' && HOST_PATTERN.test(host))) {
            throw new TypeError('media.allow: hosts must be host names, or "*.domain"');
        }
        const resourceTypes = rule.resourceTypes === undefined ? DEFAULT_RESOURCE_TYPES : rule.resourceTypes;
        if (!Array.isArray(resourceTypes) || !resourceTypes.every((type) => typeof type === 'string')) {
            throw new TypeError('media.allow: resourceTypes must be a list of strings');
        }
        const ttlMs = rule.ttlMs === undefined || rule.ttlMs === null ? null : Number(rule.ttlMs);
        if (ttlMs !== null && !(ttlMs > 0)) throw new TypeError('media.allow: ttlMs must be a positive number');
        if (rule.test !== undefined && typeof rule.test !== 'function') throw new TypeError('media.allow: test must be a function');
        if (rule.test !== undefined && hosts.length === 0) throw new TypeError('media.allow: a test needs the hosts it is asked for');

        const entry = {
            hosts: [...hosts],
            test: rule.test || null,
            urls: new Map(),
            ttlMs,
            followRedirects: rule.followRedirects === true,
            resourceTypes: new Set(resourceTypes),
        };
        const add = (value) => {
            const href = normalizeUrl(value);
            if (!href) return false;
            entry.urls.delete(href);
            entry.urls.set(href, ttlMs === null ? Infinity : Date.now() + ttlMs);
            while (entry.urls.size > MAX_MEDIA_URLS) entry.urls.delete(entry.urls.keys().next().value);
            return true;
        };
        for (const value of Array.isArray(rule.urls) ? rule.urls : []) add(value);
        const rules = byMod.get(modId) || new Set();
        rules.add(entry);
        byMod.set(modId, rules);
        const remove = () => {
            rules.delete(entry);
            if (rules.size === 0 && byMod.get(modId) === rules) byMod.delete(modId);
        };
        remove.add = add;
        return remove;
    };

    return { allow, removeMod: (modId) => byMod.delete(modId) };
};

const contentTypeOf = (file) => {
    const ext = path.extname(String(file)).toLowerCase();
    return {
        '.mp3': 'audio/mpeg',
        '.m4a': 'audio/mp4',
        '.aac': 'audio/aac',
        '.flac': 'audio/flac',
        '.wav': 'audio/wav',
        '.ogg': 'audio/ogg',
        '.opus': 'audio/ogg',
        '.mp4': 'video/mp4',
        '.m4v': 'video/mp4',
        '.webm': 'video/webm',
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
        '.png': 'image/png',
        '.webp': 'image/webp',
        '.gif': 'image/gif',
        '.svg': 'image/svg+xml',
        '.json': 'application/json',
    }[ext] || 'application/octet-stream';
};

const applyCors = (res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Range, Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
    res.setHeader('Access-Control-Expose-Headers', 'Content-Range, Accept-Ranges, Content-Length');
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
};

const pipeBody = (res, body) => {
    if (body === undefined || body === null) {
        res.end();
        return;
    }
    if (Buffer.isBuffer(body) || typeof body === 'string' || body instanceof Uint8Array) {
        res.end(Buffer.isBuffer(body) ? body : Buffer.from(body));
        return;
    }
    if (typeof body.pipe === 'function') {
        body.pipe(res);
        return;
    }
    res.end(String(body));
};

const createCompat = ({ dataDir, filesDir, cacheDir, getPort, log }) => {
    const seal = createSeal(dataDir);
    const jars = new Map();
    const mediaRules = createMediaRules();
    const mediaHandlers = new Map();

    const jarFor = (partition) => {
        const key = String(partition || 'default');
        let jar = jars.get(key);
        if (!jar) {
            jar = createJar(dataDir, key);
            jars.set(key, jar);
        }
        return jar;
    };

    const sessionApiFor = (name) => {
        const partition = String(name || 'default');
        const jar = jarFor(partition);
        return Object.freeze({
            partition,
            fetch: (url, init) => fetchWithJar(url, init, jar),
            request: (options) => clientRequest(options, jar, 0),
            resolveProxy: async () => 'DIRECT',
            setProxy: async () => undefined,
            clearStorageData: async () => jar.clear(),
            intercept: (scheme, handler) => {
                if (scheme !== 'http' && scheme !== 'https') throw new Error('net.session().intercept takes "http" or "https"');
                if (typeof handler !== 'function') throw new TypeError('net.session().intercept requires a function');
                return () => {};
            },
            refusePermissions: () => () => {},
            cookies: {
                get: async (filter) => jar.get(filter),
                set: async (details) => jar.set(details),
                remove: async (url, name) => jar.remove(url, name),
            },
            protocol: {
                handle: () => {},
                unhandle: () => {},
            },
        });
    };

    const fetchWithJar = async (url, init, jar) => {
        const target = normalizeUrl(url);
        if (!target) throw new Error('net.fetch requires an http(s) URL');
        const options = init && typeof init === 'object' ? { ...init } : {};
        const headers = new Headers(options.headers || {});
        if (options.credentials !== 'omit' && !headers.has('cookie')) {
            const cookie = jar.header(target);
            if (cookie) headers.set('cookie', cookie);
        }
        if (!headers.has('user-agent')) {
            headers.set('user-agent', 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36');
        }
        const response = await fetch(target, { ...options, headers });
        if (options.credentials !== 'omit') {
            const setCookie = typeof response.headers.getSetCookie === 'function'
                ? response.headers.getSetCookie()
                : response.headers.get('set-cookie');
            jar.store(setCookie, target);
        }
        return response;
    };

    const clientRequest = (options, jar, redirects) => {
        if (!options || typeof options !== 'object' || typeof options.url !== 'string') {
            throw new TypeError('net.request requires { url, method?, … }');
        }
        const emitter = new EventEmitter();
        const headers = {};
        const chunks = [];
        let aborted = false;
        let sent = false;
        let request = null;

        const fail = (error) => {
            if (aborted) return;
            emitter.emit('error', error instanceof Error ? error : new Error(String(error)));
        };

        const send = () => {
            if (sent) return;
            sent = true;
            const target = normalizeUrl(options.url);
            if (!target) {
                fail(new Error('net.request requires an http(s) URL'));
                return;
            }
            const parsed = new URL(target);
            const method = String(options.method || 'GET').toUpperCase();
            const outgoing = { ...headers };
            if (!Object.keys(outgoing).some((name) => name.toLowerCase() === 'cookie')) {
                const cookie = jar.header(target);
                if (cookie) outgoing.cookie = cookie;
            }
            if (!Object.keys(outgoing).some((name) => name.toLowerCase() === 'user-agent')) {
                outgoing['user-agent'] = 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
            }
            const transport = parsed.protocol === 'https:' ? https : http;
            const requestOptions = {
                method,
                headers: outgoing,
                ...(parsed.protocol === 'https:' && options.rejectUnauthorized === false
                    ? { rejectUnauthorized: false }
                    : {}),
            };
            request = transport.request(parsed, requestOptions, (response) => {
                jar.store(response.headers['set-cookie'], target);
                const status = Number(response.statusCode) || 0;
                const location = response.headers.location;
                const redirect = options.redirect === undefined ? 'follow' : options.redirect;
                if (redirect === 'follow' && location && [301, 302, 303, 307, 308].includes(status) && redirects < 8) {
                    response.resume();
                    const next = new URL(location, target).href;
                    const nextMethod = status === 303 || ((status === 301 || status === 302) && method === 'POST') ? 'GET' : method;
                    const followed = clientRequest({ ...options, url: next, method: nextMethod }, jar, redirects + 1);
                    followed.on('response', (answer) => emitter.emit('response', answer));
                    followed.on('error', fail);
                    followed.on('aborted', () => emitter.emit('aborted'));
                    followed.end();
                    return;
                }
                emitter.emit('response', response);
                response.on('aborted', () => emitter.emit('aborted'));
            });
            request.on('error', fail);
            request.on('finish', () => emitter.emit('finish'));
            for (const chunk of chunks) request.write(chunk);
            request.end();
        };

        emitter.setHeader = (name, value) => {
            if (typeof name !== 'string') throw new TypeError('setHeader requires a name');
            headers[name] = String(value);
        };
        emitter.write = (chunk) => {
            if (sent) throw new Error('net.request: write after end');
            if (chunk !== undefined && chunk !== null) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
        };
        emitter.end = (chunk) => {
            if (chunk !== undefined && chunk !== null) emitter.write(chunk);
            send();
        };
        emitter.abort = () => {
            aborted = true;
            emitter.emit('abort');
            emitter.emit('aborted');
            if (request) {
                try {
                    request.destroy(new Error('aborted'));
                } catch {
                    // Already gone.
                }
            }
        };
        return emitter;
    };

    const net = Object.freeze({
        fetch: (url, init = {}) => {
            const { session, ...rest } = init || {};
            return fetchWithJar(url, rest, jarFor(session === undefined ? 'default' : session));
        },
        request: (options = {}) => clientRequest(options, jarFor(options.session === undefined ? 'default' : options.session), 0),
        session: sessionApiFor,
        resolveProxy: async () => 'DIRECT',
    });

    const mediaApiOf = (modId) => Object.freeze({
        allow: (rule) => mediaRules.allow(modId, rule),
        parseRange,
        serve: (name, handler) => {
            if (typeof name !== 'string' || !MEDIA_NAME_PATTERN.test(name)) {
                throw new Error('media.serve requires a name matching /^[a-z0-9][a-z0-9-]{0,63}$/');
            }
            if (typeof handler !== 'function') throw new TypeError('media.serve requires a function');
            const handlers = mediaHandlers.get(modId) || new Map();
            if (handlers.has(name)) throw new Error(`media.serve: "${name}" is already served`);
            handlers.set(name, handler);
            mediaHandlers.set(modId, handlers);
            return () => {
                if (handlers.get(name) === handler) handlers.delete(name);
                if (handlers.size === 0 && mediaHandlers.get(modId) === handlers) mediaHandlers.delete(modId);
            };
        },
        url: (name, rest = '') => {
            if (typeof name !== 'string' || !MEDIA_NAME_PATTERN.test(name)) {
                throw new Error('media.url requires a name matching /^[a-z0-9][a-z0-9-]{0,63}$/');
            }
            const port = getPort();
            if (!port) throw new Error('media-server-not-ready');
            const tail = rest ? `/${String(rest).replace(/^\/+/, '')}` : '';
            return `http://127.0.0.1:${port}/mod-media/${MEDIA_TOKEN}/${encodeURIComponent(modId)}/${name}${tail}`;
        },
    });

    const handleMediaRequest = async (req, res, url) => {
        applyCors(res);
        const parts = url.pathname.split('/').filter(Boolean);
        if (parts[0] !== 'mod-media' || parts[1] !== MEDIA_TOKEN || !parts[2] || !parts[3]) {
            res.statusCode = 404;
            res.end('not found');
            return;
        }
        if (req.method === 'OPTIONS') {
            res.statusCode = 204;
            res.end();
            return;
        }
        const modId = decodeURIComponent(parts[2]);
        const name = decodeURIComponent(parts[3]);
        const handler = mediaHandlers.get(modId)?.get(name);
        if (!handler) {
            res.statusCode = 404;
            res.end('not found');
            return;
        }
        const rest = parts.slice(4).map((part) => decodeURIComponent(part)).join('/');
        const query = {};
        for (const [key, value] of url.searchParams.entries()) query[key] = value;
        let answer;
        try {
            answer = await handler({
                url: url.href,
                path: rest,
                query: Object.freeze(query),
                headers: Object.freeze({ ...req.headers }),
                range: typeof req.headers.range === 'string' ? req.headers.range : null,
            });
        } catch (error) {
            log?.('warn', `[${modId}] media.serve failed`, String(error));
            res.statusCode = 502;
            res.end('bad gateway');
            return;
        }
        if (answer === null || answer === undefined) {
            res.statusCode = 404;
            res.end('not found');
            return;
        }
        if (typeof Response !== 'undefined' && answer instanceof Response) {
            const buffer = Buffer.from(await answer.arrayBuffer());
            res.statusCode = answer.status;
            answer.headers.forEach((value, key) => res.setHeader(key, value));
            applyCors(res);
            res.setHeader('Content-Length', String(buffer.length));
            if (req.method === 'HEAD') res.end();
            else res.end(buffer);
            return;
        }
        if (answer && typeof answer === 'object' && typeof answer.file === 'string') {
            const file = path.resolve(answer.file);
            let stat;
            try {
                stat = fs.statSync(file);
            } catch {
                res.statusCode = 404;
                res.end('not found');
                return;
            }
            const range = req.method === 'HEAD' ? null : parseRange(req.headers.range, stat.size);
            if (range === 'unsatisfiable') {
                res.statusCode = 416;
                res.setHeader('Content-Range', `bytes */${stat.size}`);
                res.end();
                return;
            }
            const start = range ? range.start : 0;
            const end = range ? range.end : stat.size - 1;
            const length = stat.size === 0 ? 0 : end - start + 1;
            res.statusCode = range ? 206 : 200;
            res.setHeader('Content-Type', answer.contentType || contentTypeOf(file));
            res.setHeader('Accept-Ranges', 'bytes');
            res.setHeader('Content-Length', String(length));
            if (range) res.setHeader('Content-Range', `bytes ${start}-${end}/${stat.size}`);
            if (req.method === 'HEAD' || stat.size === 0) {
                res.end();
                return;
            }
            fs.createReadStream(file, { start, end }).pipe(res);
            return;
        }
        if (answer && typeof answer === 'object') {
            res.statusCode = Number(answer.status) || 200;
            if (answer.headers && typeof answer.headers === 'object') {
                for (const [key, value] of Object.entries(answer.headers)) {
                    if (Array.isArray(value)) res.setHeader(key, value.map(String));
                    else if (value !== undefined) res.setHeader(key, String(value));
                }
            }
            applyCors(res);
            if (req.method === 'HEAD') {
                res.end();
                return;
            }
            pipeBody(res, answer.body);
            return;
        }
        res.statusCode = 200;
        pipeBody(res, answer);
    };

    const getRuntimeSnapshot = () => {
        const stored = readJson(path.join(dataDir, 'runtime.json'), null);
        if (!stored || !stored.public || typeof stored.public !== 'object') return null;
        const snapshot = JSON.parse(safeJson(stored.public));
        const capturedAt = Number(stored.capturedAt);
        if (Number.isFinite(capturedAt) && snapshot.state === 'playing' && Number.isFinite(Number(snapshot.position))) {
            const duration = Number(snapshot.duration);
            const position = Number(snapshot.position) + Math.max(0, Date.now() - capturedAt) / 1000;
            snapshot.position = Number.isFinite(duration) && duration > 0 ? Math.min(duration, position) : position;
        }
        return snapshot;
    };

    const hostInfo = (() => {
        const info = readJson(path.join(dataDir, 'host.json'), {});
        return {
            version: typeof info.version === 'string' && info.version ? info.version : '0.8.4',
            locale: typeof info.locale === 'string' && info.locale ? info.locale : 'zh-CN',
        };
    })();

    const electronShim = () => {
        const defaultSession = sessionApiFor('default');
        const app = {
            getVersion: () => hostInfo.version,
            getName: () => 'Folia',
            getAppPath: () => filesDir,
            getPath: (name) => {
                switch (name) {
                    case 'userData':
                    case 'appData':
                        return dataDir;
                    case 'temp':
                        return cacheDir;
                    case 'home':
                        return filesDir;
                    case 'documents':
                        return process.env.FOLIA_DOCUMENTS_DIR || dataDir;
                    case 'downloads':
                        return process.env.FOLIA_DOWNLOADS_DIR || dataDir;
                    case 'music':
                        return process.env.FOLIA_MUSIC_DIR || dataDir;
                    case 'videos':
                        return process.env.FOLIA_VIDEOS_DIR || dataDir;
                    case 'logs':
                        return path.join(dataDir, 'logs');
                    default:
                        return dataDir;
                }
            },
            isPackaged: true,
            isReady: () => true,
            getAppMetrics: () => [],
            getLocale: () => hostInfo.locale,
            getSystemLocale: () => hostInfo.locale,
            getSystemLanguage: () => hostInfo.locale,
            getPreferredSystemLanguages: () => [hostInfo.locale],
            requestSingleInstanceLock: () => true,
            releaseSingleInstanceLock: () => undefined,
            setAppUserModelId: () => undefined,
            addRecentDocument: () => undefined,
            clearRecentDocuments: () => undefined,
            focus: () => undefined,
            hide: () => undefined,
            show: () => undefined,
            exit: () => undefined,
            relaunch: () => undefined,
            addListener: () => undefined,
            removeListener: () => undefined,
            removeAllListeners: () => undefined,
            emit: () => false,
            on: () => undefined,
            once: () => undefined,
            whenReady: async () => undefined,
            quit: () => undefined,
        };
        const windowStub = function BrowserWindow() {
            throw new Error('windows-unavailable-on-android');
        };
        windowStub.getAllWindows = () => [];
        windowStub.getFocusedWindow = () => null;
        const noop = () => undefined;
        const display = {
            id: 1,
            bounds: { x: 0, y: 0, width: 1080, height: 2400 },
            workArea: { x: 0, y: 0, width: 1080, height: 2400 },
            scaleFactor: 1,
            rotation: 0,
            internal: true,
            label: '',
        };
        const screen = {
            getPrimaryDisplay: () => display,
            getAllDisplays: () => [display],
            getDisplayNearestPoint: () => display,
            getDisplayMatching: () => display,
            getCursorScreenPoint: () => ({ x: 0, y: 0 }),
            getDisplayForPoint: () => display,
            on: noop,
            once: noop,
            off: noop,
            addListener: noop,
            removeListener: noop,
            onActivate: noop,
            onDeactivate: noop,
        };
        const menuStub = { popup: noop, closePopup: noop, append: noop, insert: noop, items: [] };
        const Tray = function Tray() {
            return {
                setToolTip: noop,
                setImage: noop,
                setPressedImage: noop,
                setContextMenu: noop,
                setTitle: noop,
                on: noop,
                once: noop,
                removeAllListeners: noop,
                destroy: noop,
                isDestroyed: () => true,
                popUpContextMenu: noop,
            };
        };
        const Menu = {
            buildFromTemplate: () => menuStub,
            setApplicationMenu: noop,
            getApplicationMenu: () => null,
        };
        const globalShortcut = {
            register: () => false,
            registerAll: () => undefined,
            isRegistered: () => false,
            unregister: noop,
            unregisterAll: noop,
        };
        const powerSaveBlocker = {
            start: () => 0,
            stop: noop,
            isStarted: () => false,
        };
        const nativeTheme = {
            shouldUseDarkColors: false,
            shouldUseHighContrastColors: false,
            themeSource: 'system',
            on: noop,
            once: noop,
            removeListener: noop,
        };
        const systemPreferences = {
            isDarkMode: () => false,
            getAccentColor: () => '0078d4',
            getColor: () => '#0078d4',
            on: noop,
            removeListener: noop,
        };
        return {
            app,
            safeStorage: {
                isEncryptionAvailable: () => true,
                encryptString: (text) => Buffer.from(seal.seal(String(text)), 'base64'),
                decryptString: (buffer) => seal.open(Buffer.from(buffer).toString('base64')),
            },
            net: {
                fetch: (url, init = {}) => fetchWithJar(url, init, jarFor(init?.session === undefined ? 'default' : init.session)),
                request: (options = {}) => clientRequest(options, jarFor(options.session === undefined ? 'default' : options.session), 0),
                resolveProxy: async () => 'DIRECT',
            },
            session: {
                defaultSession,
                fromPartition: (partition) => sessionApiFor(partition),
            },
            BrowserWindow: windowStub,
            screen,
            globalShortcut,
            Tray,
            Menu,
            powerSaveBlocker,
            nativeTheme,
            systemPreferences,
            shell: {
                openExternal: async () => {
                    throw new Error('shell-unavailable-on-android');
                },
                openPath: async () => {
                    throw new Error('shell-unavailable-on-android');
                },
                showItemInFolder: () => {
                    throw new Error('shell-unavailable-on-android');
                },
                beep: () => undefined,
            },
            dialog: {
                showOpenDialog: async () => ({ canceled: true, filePaths: [] }),
                showSaveDialog: async () => ({ canceled: true, filePath: undefined }),
            },
            ipcMain: { handle: () => undefined, on: () => undefined, removeHandler: () => undefined },
            ipcRenderer: { invoke: async () => { throw new Error('ipc-unavailable-on-android'); }, on: () => undefined },
            nativeImage: {
                createFromPath: () => ({ isEmpty: () => true, toPNG: () => Buffer.alloc(0) }),
            },
            Notification: class Notification {
                static isSupported() { return false; }
                show() {}
            },
        };
    };

    let shimInstalled = false;
    const installElectronShim = () => {
        if (shimInstalled) return;
        shimInstalled = true;
        const originalLoad = Module._load;
        Module._load = function load(request, parent, isMain) {
            if (request === 'electron') return electronShim();
            return originalLoad.call(this, request, parent, isMain);
        };
    };

    return {
        hostInfo,
        seal,
        net,
        media: (modId) => mediaApiOf(modId),
        legacyStore: (manifest) => createLegacyStore(dataDir, manifest),
        getRuntimeSnapshot,
        handleMediaRequest,
        installElectronShim,
        removeMedia: (modId) => {
            mediaRules.removeMod(modId);
            mediaHandlers.delete(modId);
        },
    };
};

module.exports = { createCompat, parseRange };
