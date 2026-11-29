import { IS_ANDROID_WEBVIEW } from '../utils/platform';

// src/services/androidDisplayFrameRate.ts
// 安卓显示刷新率只在这里读，不再申请。动画帧率限制只应该限制 visualizer 的 rAF 回调，不能顺手
// 把整个 WebView 窗口的显示模式锁到 30/60Hz：那样内部帧率采样和外部录屏都正常，但屏幕实际呈现
// 帧率被压低，观感就是卡。启动时撤回历史版本可能留下的申请，之后帧率设置变化也不再写系统。

type DisplayFrameRatePlugin = {
    setDisplayFrameRate?: (options: { fps: number }) => Promise<unknown>;
    getDisplayFrameRateInfo?: () => Promise<unknown>;
    sampleDisplayFrameRate?: (options: { durationMs: number }) => Promise<unknown>;
    getDisplayFrameRateJournal?: () => Promise<unknown>;
};

/** 诊断报告里的一行「系统此刻的刷新率现场」。字段缺失就是这台机器/这个内核答不出来。 */
export type DisplayFrameRateInfo = {
    refreshRate?: number;
    modeId?: number;
    modeRefreshRate?: number;
    modeWidth?: number;
    modeHeight?: number;
    supportedModes?: string[];
    preferredRefreshRate?: number;
    preferredMinRefreshRate?: number;
    preferredMaxRefreshRate?: number;
    requestedFrameRate?: number;
    screenOn?: boolean;
    /** 原生侧读不到时给出的原因（替代整段 unavailable）。 */
    error?: string;
};

export type DisplayFrameRateSample = {
    samples: number[];
    requestedFrameRate?: number;
};

const displayFrameRatePlugin = (): DisplayFrameRatePlugin | null => {
    const capacitor = (window as unknown as { Capacitor?: { Plugins?: Record<string, DisplayFrameRatePlugin> } }).Capacitor;
    return capacitor?.Plugins?.FoliaNative ?? null;
};

/** 最近一次申请的结果，给诊断报告：原生是否真的收下了、读回的请求值是多少。 */
export type DisplayFrameRateRequestResult = {
    fps: number;
    at: string;
    ok: boolean;
    cleared?: boolean;
    /** View 层真实的读回请求值；负数表示 View 没有认下这个请求。 */
    viewReadback?: number;
    /** 窗口的 preferredRefreshRate，窗口路径实际设置的值。 */
    windowPreferred?: number;
    /** 安卓 15 起的窗口刷新率下限/上限（一加这类系统只认这一对）。 */
    windowMin?: number;
    windowMax?: number;
    /** 窗口指定的显示模式 id；屏幕的模式列表里 1 通常是 120Hz。 */
    windowModeId?: number;
    error?: string;
};

let lastRequest: DisplayFrameRateRequestResult | null = null;

export const readLastDisplayFrameRateRequest = (): DisplayFrameRateRequestResult | null => lastRequest;

/** 撤回历史版本留下的系统刷新率申请；非安卓或没有原生桥时什么都不做。 */
export const clearAndroidDisplayFrameRateRequest = (): void => {
    if (!IS_ANDROID_WEBVIEW) return;
    const plugin = displayFrameRatePlugin();
    if (!plugin?.setDisplayFrameRate) return;
    const at = new Date().toISOString();
    void Promise.resolve(plugin.setDisplayFrameRate({ fps: 0 }))
        .then((result) => {
            const answer = result as {
                viewReadback?: unknown;
                windowPreferred?: unknown;
                windowMin?: unknown;
                windowMax?: unknown;
                windowModeId?: unknown;
            } | null;
            lastRequest = {
                fps: 0,
                at,
                ok: true,
                cleared: true,
                ...(typeof answer?.viewReadback === 'number' ? { viewReadback: answer.viewReadback } : {}),
                ...(typeof answer?.windowPreferred === 'number' ? { windowPreferred: answer.windowPreferred } : {}),
                ...(typeof answer?.windowMin === 'number' ? { windowMin: answer.windowMin } : {}),
                ...(typeof answer?.windowMax === 'number' ? { windowMax: answer.windowMax } : {}),
                ...(typeof answer?.windowModeId === 'number' ? { windowModeId: answer.windowModeId } : {}),
            };
        })
        .catch((error: unknown) => {
            lastRequest = { fps: 0, at, ok: false, cleared: true, error: error instanceof Error ? error.message : String(error) };
            console.warn('[DisplayFrameRate] Native frame-rate request clear failed', error);
        });
};

/** 最近 5 分钟的系统刷新率序列；没有原生桥时返回 null。 */
export const readAndroidDisplayFrameRateJournal = async (): Promise<Array<{ ageMs: number; hz: number }> | null> => {
    if (!IS_ANDROID_WEBVIEW) return null;
    const plugin = displayFrameRatePlugin();
    if (!plugin?.getDisplayFrameRateJournal) return null;
    try {
        const result = await withTimeout(plugin.getDisplayFrameRateJournal() as Promise<{ samples?: Array<[number, number]>; error?: string }>, 1500, null);
        if (result?.error) {
            console.warn('[DisplayFrameRate] Display frame-rate journal unavailable:', result.error);
            return null;
        }
        const samples = result?.samples;
        if (!Array.isArray(samples)) return null;
        return samples
            .filter(sample => Array.isArray(sample) && typeof sample[0] === 'number' && typeof sample[1] === 'number')
            .map(sample => ({ ageMs: sample[0], hz: sample[1] }));
    } catch (error) {
        console.warn('[DisplayFrameRate] Display frame-rate journal failed', error);
        return null;
    }
};

/** 启动时清理历史版本按帧率档位留下的系统刷新率申请。 */
export const installAndroidDisplayFrameRate = (): void => {
    if (typeof window === 'undefined') return;
    clearAndroidDisplayFrameRateRequest();
};

const withTimeout = async <T>(promise: Promise<T>, timeoutMs: number, fallback: T): Promise<T> => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
        return await Promise.race([
            promise,
            new Promise<T>(resolve => { timer = setTimeout(() => resolve(fallback), timeoutMs); }),
        ]);
    } finally {
        if (timer !== undefined) clearTimeout(timer);
    }
};

/** 读一次系统刷新率现场；非安卓或没有原生桥时返回 null。 */
export const readAndroidDisplayFrameRateInfo = async (): Promise<DisplayFrameRateInfo | null> => {
    if (!IS_ANDROID_WEBVIEW) return null;
    const plugin = displayFrameRatePlugin();
    if (!plugin?.getDisplayFrameRateInfo) return null;
    try {
        return await withTimeout(plugin.getDisplayFrameRateInfo() as Promise<DisplayFrameRateInfo>, 1500, null);
    } catch (error) {
        console.warn('[DisplayFrameRate] Display frame-rate info failed', error);
        return null;
    }
};

/** 连续采样一段时间的系统刷新率（默认 2 秒，每 100ms 一个点）；抓不到时返回 null。 */
export const sampleAndroidDisplayFrameRate = async (durationMs = 2000): Promise<DisplayFrameRateSample | null> => {
    if (!IS_ANDROID_WEBVIEW) return null;
    const plugin = displayFrameRatePlugin();
    if (!plugin?.sampleDisplayFrameRate) return null;
    try {
        return await withTimeout(plugin.sampleDisplayFrameRate({ durationMs }) as Promise<DisplayFrameRateSample>, durationMs + 1500, null);
    } catch (error) {
        console.warn('[DisplayFrameRate] Display frame-rate sample failed', error);
        return null;
    }
};
