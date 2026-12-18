import { registerPlugin } from '@capacitor/core';
import type {
    ModRuntimeInfo, ModSetEnabledResult, ModSignatureInfo, ModSignatureStatus, ModSourceInfo, ModsListPayload,
} from '../types';
import { isCapacitorAndroid } from '../../platform/runtime';
import builtinModPackages from 'virtual:folia-builtin-mods';
import type { WebSourceManifest } from '../../services/onlineMusic/web/foliumWebSource';
import {
    readBuiltinModEnabled, readCommunityModsEnabled, writeBuiltinModEnabled, writeCommunityModsEnabled,
} from './androidModPrefs';
import { androidModMarketBridge } from './androidModMarket';
import { markModReload } from '../../utils/chunkLoadRecovery';
import { androidNodeRpc, subscribeAndroidNodeRpc } from './androidNodeBridge';
import {
    answerAndroidSourcesOnboarding, getAndroidSourceStates, setAndroidSourceState, setAndroidSourceStatesForMod,
    subscribeAndroidSourceStates, readAndroidSourceStates,
} from './androidSourceStates';

// src/mods/android/androidModsBridge.ts
// Android 端只加载客户端模组：原生负责 zip 安装、目录、启用状态与本地 HTTP 文件服务，
// 这里把原生列表翻译成渲染层已有的 ModRuntimeInfo，复用 clientLoader 的注册/清理逻辑。
//
// 这里还补上了桌面主进程本来提供的一样东西：**内置模组的清单**。桌面版的内置音源模组在 resources/builtin-mods，
// 由主进程读出来列进模组窗口；安卓没有主进程，那些模组的代码是直接编进网页包的（androidSources.ts），
// 清单则由 Vite 的 `virtual:folia-builtin-mods` 在构建期交出。不列出来，模组窗口里就只剩用户自己装的包，
// 「内置模组」那一片永远是空的。

/** 内置（自带）音源模组的一条：清单里的东西 + 各自的开关。 */
const builtinModEntry = (manifest: WebSourceManifest, enabled: boolean): ModRuntimeInfo => {
    const sources: ModSourceInfo[] = manifest.sources.map((source) => ({
        id: source.id,
        localId: source.id,
        name: source.name,
        state: 'enabled',
        keepForMatching: source.keepForMatching === true,
        takeover: false,
        requires: source.requires ?? [],
    }));
    return {
        id: manifest.id,
        name: manifest.name,
        version: typeof manifest.version === 'string' ? manifest.version : null,
        author: typeof manifest.author === 'string' ? manifest.author : null,
        description: typeof manifest.description === 'string' ? manifest.description : null,
        permissions: [],
        status: enabled ? 'loaded' : 'disabled',
        error: null,
        enabled,
        trustStale: false,
        signature: { status: 'builtin', reason: null, keyId: null, keyLabel: null, signedAt: null, detail: null },
        devSource: false,
        experimental: [],
        embedOrigins: [],
        folia: null,
        hasMain: false,
        clientUrl: null,
        folium: 2,
        tier: 'builtin',
        kind: 'source',
        contexts: null,
        locales: typeof manifest.locales === 'string' ? manifest.locales : null,
        sources,
    };
};

/** 自带模组的 id 集合：它们的开关是网页这一侧的事，不走原生插件。 */
const BUILTIN_MOD_IDS = new Set(builtinModPackages.map(entry => entry.manifest.id));
/** 安装包自带音源占用的短 id：用户模组的 claims 不能盖掉它们。 */
const BUILTIN_SOURCE_IDS = new Set(builtinModPackages.flatMap(entry => entry.manifest.sources.map(source => source.id)));

export const isAndroidBuiltinModId = (modId: string): boolean => BUILTIN_MOD_IDS.has(modId);

const builtinMods = (): ModRuntimeInfo[] => builtinModPackages.map(
    entry => builtinModEntry(entry.manifest, readBuiltinModEnabled(entry.manifest.id)),
);

/** 「社区模组」开关：关着时用户自己装的包一律不加载（自带的照旧）。 */
export const isAndroidCommunityModsEnabled = (): boolean => readCommunityModsEnabled();

// 模组总开关由界面层注入：模组服务的闭包不许碰应用 store（D114），这里只留一个探针。
let modSystemEnabledProbe: () => boolean = () => true;
export const setAndroidModsEnabledProbe = (probe: () => boolean): void => { modSystemEnabledProbe = probe; };

type NativeMod = {
    id: string;
    dir: string;
    manifest: string;
    digest: string;
    enabled?: boolean;
    clientUrl?: string;
    rootUrl?: string;
    signature?: Partial<ModSignatureInfo>;
};

interface FoliaModsPlugin {
    list(): Promise<{ mods?: NativeMod[] }>;
    importZip(): Promise<{ imported?: string; canceled?: boolean }>;
    remove(options: { id: string }): Promise<{ deleted?: boolean }>;
    setEnabled(options: { id: string; enabled: boolean }): Promise<{ enabled?: boolean }>;
}

const FoliaMods = registerPlugin<FoliaModsPlugin>('FoliaMods');

interface FoliaNodePlugin {
    clearData(options: { modId: string }): Promise<{ ok?: boolean }>;
    reload(): Promise<{ ok?: boolean }>;
    readData(options: { modId: string; kind: 'data' | 'secrets' }): Promise<{ json?: string }>;
    writeData(options: { modId: string; kind: 'data' | 'secrets'; json: string }): Promise<{ ok?: boolean }>;
    pushRuntimeSnapshot(options: { json: string }): Promise<{ ok?: boolean }>;
    modStates(): Promise<{ json?: string }>;
}

const FoliaNode = registerPlugin<FoliaNodePlugin>('FoliaNode');

/** 原生模组调用偶尔会卡住（Capacitor 的 promise 不 settle）；诊断/设置页要能在超时后继续。 */
const withNativeTimeout = async <T>(promise: Promise<T>, ms: number, fallback: T): Promise<T> => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
        return await Promise.race([
            promise,
            new Promise<T>(resolve => { timer = setTimeout(() => resolve(fallback), ms); }),
        ]);
    } finally {
        if (timer !== undefined) clearTimeout(timer);
    }
};

export const isAndroidModsAvailable = (): boolean => isCapacitorAndroid();

const text = (value: unknown, fallback = ''): string => (
    typeof value === 'string' && value.trim() ? value.trim() : fallback
);

const strings = (value: unknown): string[] => (
    Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
);

const object = (value: unknown): Record<string, unknown> | null => (
    value !== null && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : null
);

const SIGNATURE_STATUSES: readonly ModSignatureStatus[] = ['verified', 'beta', 'unsigned', 'invalid', 'builtin'];

const signatureOf = (native: NativeMod): ModSignatureInfo => {
    const raw = object(native.signature);
    const status = raw && SIGNATURE_STATUSES.includes(raw.status as ModSignatureStatus)
        ? raw.status as ModSignatureStatus
        : 'unsigned';
    const signedAt = raw && typeof raw.signedAt === 'string' && raw.signedAt.trim() ? raw.signedAt.trim() : null;
    const reason = raw && typeof raw.reason === 'string' && raw.reason.trim()
        ? raw.reason as ModSignatureInfo['reason']
        : null;
    return {
        status,
        reason,
        keyId: raw && typeof raw.keyId === 'string' && raw.keyId.trim() ? raw.keyId.trim() : null,
        keyLabel: raw && typeof raw.keyLabel === 'string' && raw.keyLabel.trim() ? raw.keyLabel.trim() : null,
        signedAt,
        detail: raw && typeof raw.detail === 'string' && raw.detail.trim() ? raw.detail.trim() : null,
    };
};

const manifestOf = (native: NativeMod): Record<string, unknown> | null => {
    try {
        return object(JSON.parse(native.manifest));
    } catch {
        return null;
    }
};

/** Which user mod holds each short id it claims; the first in the list wins, as a built-in row is never claimed. */
const claimHolders = (natives: readonly NativeMod[]): Map<string, string> => {
    const holders = new Map<string, string>();
    for (const native of natives) {
        const manifest = manifestOf(native);
        if (!manifest) continue;
        const modId = text(manifest.id, native.id);
        const sources = Array.isArray(manifest.sources) ? manifest.sources : [];
        for (const source of sources) {
            const entry = object(source);
            const claims = object(entry?.claims);
            const shortId = claims && typeof claims.id === 'string' ? claims.id : '';
            if (!shortId || BUILTIN_SOURCE_IDS.has(shortId) || holders.has(shortId)) continue;
            holders.set(shortId, modId);
        }
    }
    return holders;
};

/**
 * 安卓没有主进程做 sourceOwnership：这里按桌面同一条规则给用户模组定源 id。
 * 有 claims 且没有被内置源或别的用户模组占着，就接管短 id；否则用 `folium.<mod id>.<local id>`。
 */
const userSources = (
    modId: string,
    manifest: Record<string, unknown>,
    holders: ReadonlyMap<string, string>,
    states: ReturnType<typeof readAndroidSourceStates>,
): ModSourceInfo[] => {
    const declared = Array.isArray(manifest.sources) ? manifest.sources : [];
    return declared.flatMap((value) => {
        const entry = object(value);
        if (!entry) return [];
        const localId = text(entry.id);
        if (!localId) return [];
        const claims = object(entry.claims);
        const claimId = claims && typeof claims.id === 'string' ? claims.id : null;
        const takeover = claimId !== null && holders.get(claimId) === modId;
        const id = takeover ? claimId : `folium.${modId}.${localId}`;
        return [{
            id,
            localId,
            name: typeof entry.name === 'string' || object(entry.name) ? entry.name as string | Record<string, string> : localId,
            state: states[id] ?? 'enabled',
            keepForMatching: entry.keepForMatching === true,
            takeover,
            requires: strings(entry.requires),
            claims: claimId,
        }];
    });
};

/** A stable tag of the source-state table, so switching one remakes the mod's client (clientLoader compares URLs). */
const sourceStatesTag = (states: ReturnType<typeof readAndroidSourceStates>): string => {
    let hash = 2166136261;
    for (const [id, state] of Object.entries(states).sort(([left], [right]) => left.localeCompare(right))) {
        for (const character of `${id}=${state};`) {
            hash ^= character.charCodeAt(0);
            hash = Math.imul(hash, 16777619);
        }
    }
    return (hash >>> 0).toString(36);
};

const parseMod = (
    native: NativeMod,
    holders: ReadonlyMap<string, string>,
    states: ReturnType<typeof readAndroidSourceStates>,
): ModRuntimeInfo | null => {
    let manifest: Record<string, unknown>;
    try {
        manifest = JSON.parse(native.manifest) as Record<string, unknown>;
    } catch {
        return null;
    }
    const id = text(manifest.id, native.id);
    const hasMain = Boolean(manifest.main);
    const kind = Array.isArray(manifest.sources) && manifest.sources.length > 0 ? 'source' : 'standard';
    const sources = kind === 'source' ? userSources(id, manifest, holders, states) : [];
    // 音源全关的模组什么都不跑（与桌面的 sourcesOff 同义）：客户端不加载，音源也就不会注册。
    const sourcesOff = kind === 'source' && sources.length > 0
        && sources.every((source) => source.state === 'disabled');
    const loaded = native.enabled === true && !sourcesOff;
    const rawClientUrl = native.clientUrl ?? null;
    const clientUrl = loaded
        ? (kind === 'source' && rawClientUrl
            ? `${rawClientUrl}${rawClientUrl.includes('?') ? '&' : '?'}foliaSources=${sourceStatesTag(states)}`
            : rawClientUrl)
        : null;
    return {
        id,
        name: text(manifest.name, id),
        version: text(manifest.version) || null,
        author: text(manifest.author) || null,
        description: text(manifest.description) || null,
        permissions: strings(manifest.permissions),
        status: loaded ? 'loaded' : 'disabled',
        error: null,
        enabled: native.enabled === true,
        trustStale: false,
        signature: signatureOf(native),
        devSource: false,
        experimental: strings(manifest.experimental),
        embedOrigins: strings(manifest.embedOrigins),
        folia: text(manifest.folia) || null,
        repository: text(manifest.repository) || null,
        bugs: text(manifest.bugs) || null,
        hasMain,
        clientUrl,
        // 用户自己装进来的包：模组窗口把它当「社区模组」，开关关着时先按住。
        folium: manifest.folium === 2 ? 2 : 1,
        tier: 'user',
        kind,
        contexts: Array.isArray(manifest.contexts)
            ? manifest.contexts.filter((value): value is 'main' | 'export' => value === 'main' || value === 'export')
            : null,
        locales: text(manifest.locales) || null,
        localesBaseUrl: text(native.rootUrl) || null,
        sources,
        sourcesOff,
        uninstallable: true,
    };
};

/** 原生列表的 id 是模组目录名；清单 id 才是界面和桌面主进程用的 id。 */
const nativeManifestId = (native: NativeMod): string => {
    try {
        return text((JSON.parse(native.manifest) as Record<string, unknown>).id, native.id);
    } catch {
        return native.id;
    }
};

/*
 * 清单 id 才是界面上点卸载的 id，目录名不能拿来当同一性判断：两个包的清单 id 相同，
 * 或某个目录名恰好等于另一个包的清单 id 时，按 `find` 取第一个会删错包。
 * 所以只认清单 id，且必须唯一；0 个（不是用户模组）与多个（有歧义）都拒绝删除。
 */
const nativeDirectoryOf = async (id: string): Promise<{ directory: string | null; ambiguous: boolean }> => {
    try {
        const answer = await FoliaMods.list();
        const mods = Array.isArray(answer?.mods) ? answer.mods : [];
        const matches = mods.filter((mod) => nativeManifestId(mod) === id);
        if (matches.length === 1) return { directory: matches[0].id, ambiguous: false };
        return { directory: null, ambiguous: matches.length > 1 };
    } catch {
        return { directory: null, ambiguous: false };
    }
};

export const listAndroidMods = async (): Promise<ModsListPayload> => {
    const empty: ModsListPayload = {
        mods: [],
        ffmpeg: { available: false, path: null, version: null, candidates: [] },
        directories: [],
        startSkipped: false,
    };
    if (!isCapacitorAndroid()) return empty;
    // 总开关关闭时不加载任何模组代码：连列表都不返回，clientLoader 不会启动它们。
    if (!modSystemEnabledProbe()) return empty;
    // 自带的音源模组一直在：它们的代码已经编进网页包，跟总开关没关系（总开关关掉时界面本来就不显示这一页）。
    const mods = builtinMods();
    let userMods: ModRuntimeInfo[] = [];
    try {
        // A wedged native list (its Capacitor promise never settling) must not hang every reader — the
        // Settings → Sources page waits on this and would stay blank forever. Bound it; built-ins still list.
        const answer = await withNativeTimeout(FoliaMods.list(), 6000, { mods: [] });
        const natives = Array.isArray(answer?.mods) ? answer.mods : [];
        const holders = claimHolders(natives);
        const states = readAndroidSourceStates();
        userMods = natives
            .map((native) => parseMod(native, holders, states))
            .filter((mod): mod is ModRuntimeInfo => mod !== null);
        try {
            const runtime = await withNativeTimeout(FoliaNode.modStates(), 2000, { json: undefined } as { json?: string });
            const parsed = runtime?.json ? JSON.parse(runtime.json) as { results?: Array<{ id?: string; loaded?: boolean; error?: string }> } : null;
            const failures = new Map((parsed?.results ?? [])
                .filter((entry) => entry && entry.loaded === false && typeof entry.id === 'string')
                .map((entry) => [entry.id as string, typeof entry.error === 'string' ? entry.error : 'main-failed']));
            if (failures.size > 0) {
                userMods = userMods.map((mod) => (
                    failures.has(mod.id) ? { ...mod, error: `main-failed:${failures.get(mod.id)}` } : mod
                ));
            }
        } catch (error) {
            console.warn('[Mods] Android: Node main state could not be read', error);
        }
    } catch (error) {
        console.warn('[Mods] Android list failed', error);
    }
    // 社区模组关着：用户装的包照旧列出来（不然用户找不到、也不知道为什么没跑），但标成未启用，
    // clientLoader 只启动 status === 'loaded' 的那些，所以它们不会运行。
    if (!isAndroidCommunityModsEnabled()) {
        userMods = userMods.map((mod) => (mod.enabled ? { ...mod, enabled: false, status: 'disabled' } : mod));
    }
    return { ...empty, mods: [...mods, ...userMods] };
};

export const setAndroidModEnabled = async (id: string, enabled: boolean): Promise<ModSetEnabledResult> => {
    // 自带的音源模组：开关存在网页这一侧，拨完要当场把它那一家音源注册/注销掉。
    if (isAndroidBuiltinModId(id)) {
        writeBuiltinModEnabled(id, enabled);
        setAndroidSourceStatesForMod(id, enabled ? 'enabled' : 'disabled');
        try {
            const { applyAndroidBuiltinSourceEnabled } = await import('../../services/onlineMusic/web/androidSources');
            if (!applyAndroidBuiltinSourceEnabled(id, enabled)) {
                console.warn(`[Mods] Android: ${id} has no source to switch`);
            }
        } catch (error) {
            console.warn(`[Mods] Android: ${id} could not be switched`, error);
            return { ok: false, error: 'enable-failed', mods: (await listAndroidMods()).mods };
        }
        return { ok: true, mods: (await listAndroidMods()).mods };
    }
    // 社区模组关着时不许把用户装的包打开：这正是那个开关的意思。
    if (enabled && !isAndroidCommunityModsEnabled()) {
        return { ok: false, error: 'community-off', mods: (await listAndroidMods()).mods };
    }
    try {
        markModReload();
        await FoliaMods.setEnabled({ id, enabled });
        return { ok: true, mods: (await listAndroidMods()).mods };
    } catch (error) {
        return {
            ok: false,
            error: error instanceof Error ? error.message : String(error),
            mods: (await listAndroidMods()).mods,
        };
    }
};

export const importAndroidModZip = async (): Promise<{ imported?: string; canceled?: boolean; error?: string }> => {
    try {
        markModReload();
        return await FoliaMods.importZip();
    } catch (error) {
        console.warn('[Mods] Android import failed', error);
        return { error: error instanceof Error ? error.message : String(error) };
    }
};

const removeNativeModDirectory = async (dir: string): Promise<boolean> => {
    try {
        markModReload();
        const answer = await FoliaMods.remove({ id: dir });
        return answer?.deleted === true;
    } catch {
        return false;
    }
};

export const removeAndroidMod = async (id: string): Promise<boolean> => {
    const { directory: dir, ambiguous } = await nativeDirectoryOf(id);
    return !ambiguous && dir !== null && removeNativeModDirectory(dir);
};

/** 与桌面主进程 folia-mods:uninstall 同形；只处理用户模组目录里的包。 */
const uninstallAndroidMod = async (id: string): Promise<{ ok: boolean; error?: string; mods?: ModRuntimeInfo[] }> => {
    const { directory: dir, ambiguous } = await nativeDirectoryOf(id);
    if (ambiguous) return { ok: false, error: `uninstall-ambiguous:${id}`, mods: (await listAndroidMods()).mods };
    if (dir === null) return { ok: false, error: 'uninstall-not-user-mod', mods: (await listAndroidMods()).mods };
    const deleted = await removeNativeModDirectory(dir);
    if (!deleted) return { ok: false, error: 'uninstall-failed', mods: (await listAndroidMods()).mods };
    return { ok: true, mods: (await listAndroidMods()).mods };
};

/**
 * "Clear data" of a source on Android. The window already removes its page-store keys and cache when
 * `pageStorePrefixes` comes back; here we also drop the mod's renderer storage and the Node main entry's
 * data/cache folders, then reload the main entries so nothing keeps a cookie in memory.
 */
const clearAndroidSourceData = async (sourceId: string): Promise<{
    ok: boolean;
    error?: string;
    pageStorePrefixes?: string[];
}> => {
    let modId: string | null = null;
    try {
        const { mods } = await listAndroidMods();
        const carrying = mods.filter((mod) => mod.sources?.some((source) => source.id === sourceId));
        modId = (carrying.find((mod) => mod.enabled) ?? carrying[0])?.id ?? null;
    } catch (error) {
        console.warn('[Mods] Android: could not find the mod that carries the source', sourceId, error);
    }
    if (modId) {
        try {
            localStorage.removeItem(`folia:mod:${modId}:data`);
            localStorage.removeItem(`folia:mod:${modId}:secrets`);
        } catch {
            // Clearing the window's own storage is best effort.
        }
        try {
            await FoliaNode.clearData({ modId });
        } catch (error) {
            console.warn('[Mods] Android: clearing the Node data of', modId, 'failed', error);
        }
    }
    return {
        ok: true,
        pageStorePrefixes: [`online_provider:${sourceId}:`, `online_provider_${sourceId}_`],
    };
};

/** 与 electron 的 window.electron.mods 同形的最小子集；clientLoader 只用到 list/set/reload。 */

type NativeHttpResponse = {
    status?: number;
    headers?: Array<{ name?: string; value?: string }> | Record<string, string>;
    bodyBase64?: string;
};

const nativePlugin = (): { httpRequest?: (options: Record<string, unknown>) => Promise<NativeHttpResponse> } | null => {
    const capacitor = (window as unknown as { Capacitor?: { Plugins?: Record<string, unknown> } }).Capacitor;
    return (capacitor?.Plugins?.FoliaNative as { httpRequest?: (options: Record<string, unknown>) => Promise<NativeHttpResponse> } | undefined) ?? null;
};

const decodeBase64 = (value: string): string => {
    const binary = atob(value || '');
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
    return new TextDecoder().decode(bytes);
};

const normalizeHeaders = (headers: NativeHttpResponse['headers']): Record<string, string> => {
    if (Array.isArray(headers)) {
        return Object.fromEntries(headers
            .filter(header => typeof header?.name === 'string')
            .map(header => [String(header.name), String(header.value ?? '')]));
    }
    return headers && typeof headers === 'object' ? headers : {};
};

const invokeAndroidNetFetch = async (
    _modId: string,
    url: string,
    init: unknown,
): Promise<{ ok: boolean; result?: unknown; error?: string }> => {
    const plugin = nativePlugin();
    if (!plugin?.httpRequest) return { ok: false, error: 'native-http-unavailable' };
    const options = (init && typeof init === 'object' ? init : {}) as {
        method?: string;
        headers?: Record<string, string> | Array<[string, string]>;
        body?: unknown;
        redirect?: string;
    };
    const headers: Record<string, string> = {};
    if (Array.isArray(options.headers)) {
        for (const [name, value] of options.headers) headers[name] = value;
    } else if (options.headers) {
        Object.assign(headers, options.headers);
    }
    if (!Object.keys(headers).some(name => name.toLowerCase() === 'user-agent')) {
        // 桌面主进程的 net.fetch 带 Chromium UA；原生 OkHttp 默认 UA 会被豆瓣/百度直接拒绝。
        headers['User-Agent'] = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
    }
    let bodyText = '';
    if (typeof options.body === 'string') bodyText = options.body;
    else if (options.body instanceof URLSearchParams) bodyText = options.body.toString();
    try {
        const response = await plugin.httpRequest({
            url,
            method: (options.method || 'GET').toUpperCase(),
            headers,
            bodyText,
            redirect: options.redirect || 'follow',
            timeoutMs: 30000,
        });
        return {
            ok: true,
            result: {
                status: Number(response.status || 0),
                statusText: '',
                headers: normalizeHeaders(response.headers),
                body: decodeBase64(response.bodyBase64 || ''),
            },
        };
    } catch (error) {
        return { ok: false, error: error instanceof Error ? error.message : String(error) };
    }
};

const storageKey = (modId: string, kind: 'data' | 'secrets') => 'folia:mod:' + modId + ':' + kind;

const readLocalStorage = (modId: string, kind: 'data' | 'secrets'): Record<string, unknown> => {
    try {
        const raw = localStorage.getItem(storageKey(modId, kind));
        return raw ? JSON.parse(raw) as Record<string, unknown> : {};
    } catch {
        return {};
    }
};

const writeLocalStorage = (modId: string, kind: 'data' | 'secrets', value: Record<string, unknown>) => {
    localStorage.setItem(storageKey(modId, kind), JSON.stringify(value));
};

const readModStorage = async (modId: string, kind: 'data' | 'secrets'): Promise<Record<string, unknown>> => {
    try {
        const answer = await FoliaNode.readData({ modId, kind });
        if (typeof answer?.json === 'string') {
            const parsed = JSON.parse(answer.json) as unknown;
            if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
                return parsed as Record<string, unknown>;
            }
        }
    } catch (error) {
        console.warn('[Mods] Android: native mod storage could not be read', kind, modId, error);
    }
    return readLocalStorage(modId, kind);
};

const writeModStorage = async (modId: string, kind: 'data' | 'secrets', value: Record<string, unknown>): Promise<boolean> => {
    try {
        const answer = await FoliaNode.writeData({ modId, kind, json: JSON.stringify(value) });
        if (answer?.ok === true) return true;
    } catch (error) {
        console.warn('[Mods] Android: native mod storage could not be written', kind, modId, error);
    }
    try {
        writeLocalStorage(modId, kind, value);
        return true;
    } catch {
        return false;
    }
};

const invokeAndroidStorage = async (
    modId: string,
    operation: 'get' | 'set' | 'has' | 'delete' | 'keys',
    key?: string,
    value?: unknown,
): Promise<{ ok: boolean; result?: unknown; error?: string }> => {
    const data = await readModStorage(modId, 'data');
    switch (operation) {
        case 'get': return { ok: true, result: key ? data[key] : undefined };
        case 'set': {
            if (!key) return { ok: false, error: 'key is required' };
            data[key] = value;
            return await writeModStorage(modId, 'data', data)
                ? { ok: true, result: undefined }
                : { ok: false, error: 'storage-write-failed' };
        }
        case 'has': return { ok: true, result: Boolean(key && Object.prototype.hasOwnProperty.call(data, key)) };
        case 'delete': {
            if (key) delete data[key];
            return await writeModStorage(modId, 'data', data)
                ? { ok: true, result: undefined }
                : { ok: false, error: 'storage-write-failed' };
        }
        case 'keys': return { ok: true, result: Object.keys(data) };
        default: return { ok: false, error: 'unsupported-storage-operation' };
    }
};

const invokeAndroidSecrets = async (
    modId: string,
    operation: 'get' | 'has' | 'set' | 'declare' | 'state',
    key?: string | readonly string[],
    value?: string | null,
): Promise<{ ok: boolean; result?: unknown; error?: string }> => {
    const stored = await readModStorage(modId, 'secrets');
    const data = Object.fromEntries(
        Object.entries(stored).filter((entry): entry is [string, string] => typeof entry[1] === 'string'),
    );
    const write = async (next: Record<string, string>) => writeModStorage(modId, 'secrets', next);
    switch (operation) {
        case 'get': return { ok: true, result: typeof key === 'string' ? data[key] : undefined };
        case 'has': return { ok: true, result: typeof key === 'string' && Boolean(data[key]) };
        case 'set': {
            if (typeof key !== 'string') return { ok: false, error: 'key is required' };
            if (typeof value === 'string' && value) data[key] = value;
            else delete data[key];
            return await write(data)
                ? { ok: true, result: undefined }
                : { ok: false, error: 'secret-write-failed' };
        }
        case 'declare': return { ok: true, result: undefined };
        case 'state': {
            const keys = Array.isArray(key) ? key : [];
            return { ok: true, result: Object.fromEntries(keys.map(name => [name, Boolean(data[name])])) };
        }
        default: return { ok: false, error: 'unsupported-secret-operation' };
    }
};

export const androidModsBridge = {
    listMods: listAndroidMods,
    setModEnabled: setAndroidModEnabled,
    reloadMods: async () => (await listAndroidMods()).mods,
    onModsStateChanged: () => () => undefined,
    // 桌面主进程专属的能力：Android 上没有对应实现，明确返回不可用而不是抛错。
    getFfmpegStatus: async () => ({ available: false, path: null, version: null, candidates: [] }),
    openModsDirectory: async () => ({ ok: false, error: 'unsupported-on-android' }),
    installModFromZip: async () => ({ ok: false, error: 'unsupported-on-android' }),
    // 「从 zip 安装模组」（设置 → 音源 / 模组窗口的那个按钮）在安卓上就是系统文件选择器 + 原生解压。
    installModFromPickedZip: async () => {
        const result = await importAndroidModZip();
        if (result.canceled) return { ok: false, error: 'install-cancelled' };
        return result.imported ? { ok: true, id: result.imported } : { ok: false, error: result.error };
    },
    getModStorageUsage: async () => ({ ok: true, data: 0, cache: 0 }),
    clearModCache: async () => ({ ok: false, error: 'unsupported-on-android' }),
    cancelExport: async () => undefined,
    onExportProgress: () => () => undefined,
    onModLog: () => () => undefined,
    invokeModNetFetch: invokeAndroidNetFetch,
    invokeModRpc: androidNodeRpc,
    onModRpcMessage: subscribeAndroidNodeRpc,
    invokeModStorage: invokeAndroidStorage,
    invokeModSecrets: invokeAndroidSecrets,
    // App 的主机桥会在播放状态变化时推快照；Node 宿主把它写到 runtime.json，供 api.runtime 读取。
    pushRuntimeSnapshot: async (snapshot: unknown) => {
        try {
            await FoliaNode.pushRuntimeSnapshot({ json: JSON.stringify(snapshot) });
        } catch (error) {
            console.warn('[Mods] Android: runtime snapshot could not be stored', error);
        }
    },
    // 桌面版这两个在主进程里（communityMods.cjs 的 MOD_COMMUNITY_ENABLED）；安卓上就是 androidModPrefs 那个键。
    setCommunityMods: async (enable: boolean) => {
        writeCommunityModsEnabled(enable === true);
        return { ok: true, enabled: enable === true };
    },
    getCommunityMods: async () => ({ ok: true, enabled: isAndroidCommunityModsEnabled() }),
    // 桌面版的模组市场在主进程（market.cjs）；安卓用同一份目录协议的原生桥实现。
    getMarketCatalog: androidModMarketBridge.getMarketCatalog,
    getMarketReadme: androidModMarketBridge.getMarketReadme,
    installFromMarket: androidModMarketBridge.installFromMarket,
    onMarketProgress: androidModMarketBridge.onMarketProgress,
    uninstallMod: uninstallAndroidMod,
    clearSourceData: clearAndroidSourceData,
    // 桌面版音源开关表在主进程；安卓用同形的本地表 + 现成的音源注册/注销。
    getSourceStates: getAndroidSourceStates,
    setSourceState: setAndroidSourceState,
    answerSourcesOnboarding: answerAndroidSourcesOnboarding,
    onSourceStatesChanged: subscribeAndroidSourceStates,
};
