import type { ModRuntimeInfo, ModSourceState, ModSourceStateRow, ModSourceStatesPayload } from '../types';
import builtinModPackages from 'virtual:folia-builtin-mods';
import { getStoredString, setStoredString } from '../../stores/storagePrimitives';
import { writeBuiltinModEnabled } from './androidModPrefs';

// src/mods/android/androidSourceStates.ts
// 桌面版的 source states 表在主进程（mods.sourceStates）；安卓没有主进程，按安卓专属桥接规则
// 把同一张表落到 localStorage，并由 androidModsBridge 暴露同形的 get/set。
// 开关的即时生效复用内置音源模组的注册/注销（androidSources.ts 已有的那条路）。

const STATES_KEY = 'mods_source_states';
const ONBOARDING_KEY = 'mods_sources_onboarding';
const STATE_VALUES: readonly ModSourceState[] = ['enabled', 'matching', 'disabled'];

/** 用户模组列表偶尔卡住（原生调用不返回）时，仍要把内置音源这一层交出去，页面不能因此空白。 */
const withTimeout = async <T>(promise: Promise<T>, ms: number, fallback: T): Promise<T> => {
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

const readStates = (): Record<string, ModSourceState> => {
    try {
        const parsed: unknown = JSON.parse(getStoredString(STATES_KEY, '{}'));
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
        return Object.fromEntries(Object.entries(parsed).filter((entry): entry is [string, ModSourceState] => (
            STATE_VALUES.includes(entry[1] as ModSourceState)
        )));
    } catch {
        return {};
    }
};

/** 本窗口保存的音源状态；模组列表也读它，用来决定一个源是否注册。 */
export const readAndroidSourceStates = (): Record<string, ModSourceState> => readStates();

const builtinSourceRows = (states: Record<string, ModSourceState>): ModSourceStateRow[] => builtinModPackages.flatMap((entry) => (
    entry.manifest.sources.map(source => ({
        sourceId: source.id,
        modId: entry.manifest.id,
        tier: 'builtin' as const,
        state: states[source.id] ?? 'enabled',
        name: source.name,
        keepForMatching: source.keepForMatching === true,
        takeover: false,
        loaded: true,
        mainState: 'none' as const,
    }))
));

const userSourceRows = (
    mods: readonly ModRuntimeInfo[],
    states: Record<string, ModSourceState>,
): ModSourceStateRow[] => mods
    .filter(mod => mod.tier === 'user')
    .flatMap(mod => (mod.sources ?? []).map(source => ({
        sourceId: source.id,
        modId: mod.id,
        tier: 'user' as const,
        state: states[source.id] ?? 'enabled',
        name: source.name,
        keepForMatching: source.keepForMatching,
        takeover: source.takeover,
        loaded: mod.enabled && (states[source.id] ?? 'enabled') !== 'disabled',
        mainState: mod.hasMain ? 'ready' as const : 'none' as const,
    })));

/**
 * 设置 → 音源用的整张表。用户模组在调用时才经模组桥读取：本模块被模组桥静态引用（读状态），
 * 静态反向引用会形成循环。
 */
const buildSourceStatesPayload = async (): Promise<{
    states: Record<string, ModSourceState>;
    sources: ModSourceStateRow[];
    sourcesOnboarding: boolean;
}> => {
    const states = readStates();
    let userMods: ModRuntimeInfo[] = [];
    try {
        const { listAndroidMods } = await import('./androidModsBridge');
        const listed = await withTimeout(listAndroidMods(), 7000, null);
        if (listed) userMods = listed.mods;
    } catch (error) {
        console.warn('[Mods] Android: could not read the user mods for the source list', error);
    }
    return {
        states,
        sources: [...builtinSourceRows(states), ...userSourceRows(userMods, states)],
        sourcesOnboarding: getStoredString(ONBOARDING_KEY, 'done') === 'pending',
    };
};

/**
 * 音源状态表与「内置模组开关」是同一件事的两面：模组窗口的开关写在 builtinModEnabled，
 * 设置 → 音源的开关写在这里。任何一边改完都必须把另一边对齐，否则刷新后开关会弹回去，
 * 用户看到的就是「关不掉」。一个模组有多个音源时，只要还有一个没关，模组就算开着。
 */
const syncBuiltinModEnabled = (modId: string): void => {
    const entry = builtinModPackages.find(pkg => pkg.manifest.id === modId);
    if (!entry) return;
    const states = readStates();
    const anyEnabled = entry.manifest.sources.some(source => (states[source.id] ?? 'enabled') !== 'disabled');
    writeBuiltinModEnabled(modId, anyEnabled);
};

/** 模组窗口拨动内置模组开关时，把它的所有音源状态一起改掉。 */
export const setAndroidSourceStatesForMod = (modId: string, state: ModSourceState): void => {
    const entry = builtinModPackages.find(pkg => pkg.manifest.id === modId);
    if (!entry) return;
    const states = readStates();
    for (const source of entry.manifest.sources) states[source.id] = state;
    setStoredString(STATES_KEY, JSON.stringify(states));
};

export const getAndroidSourceStates = async (): Promise<{ ok: boolean } & ModSourceStatesPayload & { hasSourceMods: boolean; sourcesOnboarding: boolean }> => {
    const payload = await buildSourceStatesPayload();
    return {
        ok: true,
        ...payload,
        hasSourceMods: true,
    };
};

/** 模组窗口的开关也被视为音源状态变更，订阅者（设置 → 音源页）要跟着刷新。 */
const stateListeners = new Set<(payload: ModSourceStatesPayload) => void>();

export const subscribeAndroidSourceStates = (listener: (payload: ModSourceStatesPayload) => void): (() => void) => {
    stateListeners.add(listener);
    return () => { stateListeners.delete(listener); };
};

const notifySourceStates = (payload: ModSourceStatesPayload): void => {
    stateListeners.forEach((listener) => {
        try { listener(payload); } catch { /* one broken listener must not stop others */ }
    });
};

export const setAndroidSourceState = async (
    sourceId: string,
    state: ModSourceState,
): Promise<{ ok: boolean; error?: string } & Partial<ModSourceStatesPayload>> => {
    if (!STATE_VALUES.includes(state)) return { ok: false, error: `unknown-source-state:${String(state)}` };
    const entry = builtinModPackages.find(pkg => pkg.manifest.sources.some(source => source.id === sourceId));
    const states = { ...readStates(), [sourceId]: state };
    setStoredString(STATES_KEY, JSON.stringify(states));
    setStoredString(ONBOARDING_KEY, 'done');
    if (entry) {
        syncBuiltinModEnabled(entry.manifest.id);
        const { applyAndroidBuiltinSourceEnabled } = await import('../../services/onlineMusic/web/androidSources');
        applyAndroidBuiltinSourceEnabled(entry.manifest.id, state !== 'disabled');
    } else {
        const { listAndroidMods } = await import('./androidModsBridge');
        const owner = (await listAndroidMods()).mods
            .find(mod => mod.sources?.some(source => source.id === sourceId));
        if (!owner) return { ok: false, error: 'source-not-found' };
    }
    const payload = await buildSourceStatesPayload();
    notifySourceStates(payload);
    return { ok: true, ...payload };
};

export const answerAndroidSourcesOnboarding = async (
    choices: Record<string, ModSourceState>,
): Promise<{ ok: boolean; error?: string } & Partial<ModSourceStatesPayload>> => {
    if (getStoredString(ONBOARDING_KEY, 'done') !== 'pending') return { ok: false, error: 'sources-onboarding-not-owed' };
    const states = readStates();
    for (const [sourceId, state] of Object.entries(choices)) {
        if (!STATE_VALUES.includes(state)) return { ok: false, error: 'sources-onboarding-invalid' };
        states[sourceId] = state;
    }
    setStoredString(STATES_KEY, JSON.stringify(states));
    for (const modId of new Set(Object.keys(choices).flatMap(sourceId => (
        builtinModPackages
            .filter(pkg => pkg.manifest.sources.some(source => source.id === sourceId))
            .map(pkg => pkg.manifest.id)
    )))) syncBuiltinModEnabled(modId);
    setStoredString(ONBOARDING_KEY, 'done');
    const payload = await buildSourceStatesPayload();
    notifySourceStates(payload);
    return { ok: true, ...payload };
};
