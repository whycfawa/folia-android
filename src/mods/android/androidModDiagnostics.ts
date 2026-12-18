import { getStoredString, setStoredString } from '../../stores/storagePrimitives';
import { isCapacitorAndroid } from '../../platform/runtime';
import { androidModMarketBridge } from './androidModMarket';
import { getAndroidSourceStates } from './androidSourceStates';
import { invokeModRpc, isModsBridgeAvailable } from '../ipc';
import { listAndroidMods } from './androidModsBridge';

// src/mods/android/androidModDiagnostics.ts
// 诊断报告用的模组现场：桥在不在、总开关/社区开关、音源表、市场目录缓存，以及最近一次操作错误。
// 只写本地状态与错误码，不写 cookie / token / 账号。

const ERROR_KEY = 'mod_last_error';
const MAX_ENTRIES = 8;

export type ModErrorEntry = { at: string; operation: string; error: string };

export const noteModError = (operation: string, error: string | undefined): void => {
    if (!error) return;
    try {
        const previous: unknown = JSON.parse(getStoredString(ERROR_KEY, '[]'));
        const entries = Array.isArray(previous) ? previous.filter((entry): entry is ModErrorEntry => (
            Boolean(entry) && typeof entry === 'object' && typeof entry.at === 'string'
            && typeof entry.operation === 'string' && typeof entry.error === 'string'
        )) : [];
        entries.unshift({ at: new Date().toISOString(), operation, error });
        setStoredString(ERROR_KEY, JSON.stringify(entries.slice(0, MAX_ENTRIES)));
    } catch {
        // Diagnostics must never break the action that is being reported.
    }
};

const formatBridgeMs = (value: unknown): string => (
    typeof value === 'number' && Number.isFinite(value)
        ? `${Math.round(value)}ms`
        : 'n/a'
);

/** 诊断是只读快照：任何原生桥调用卡住都不该让「复制诊断数据」整体挂起。 */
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

/** 单行诊断文本：剥掉控制字符（含换行）并截断，避免模组字段伪造诊断行。 */
const sanitizeDiagText = (value: string): string => (
    value.replace(/[\u0000-\u001F\u007F]+/g, ' ').slice(0, 240)
);

const readWorkBuddyBridgeTimingLines = async (): Promise<string[]> => {
    const answer = await invokeModRpc('workbuddy-bridge', 'status', []);
    if (!answer.ok) {
        return [`  workbuddy bridge timing: unavailable (${answer.error ?? 'rpc-failed'})`];
    }
    const result = answer.result && typeof answer.result === 'object' && !Array.isArray(answer.result)
        ? answer.result as Record<string, unknown>
        : null;
    const timing = result?.lastChatTiming;
    if (!timing || typeof timing !== 'object') {
        return ['  workbuddy bridge timing: no timing recorded by this mod version'];
    }
    const value = timing as {
        at?: number;
        model?: string;
        kind?: string;
        upstreamHeadersMs?: number;
        firstChunkMs?: number;
        firstTokenMs?: number;
        upstreamBodyMs?: number;
        gatewayMs?: number;
        status?: number;
        ok?: boolean;
        error?: string;
    };
    return [
        '  workbuddy bridge timing:'
        + ` mod_ver=${typeof result?.version === 'string' ? result?.version : 'unknown'}`
        + ` kind=${value.kind || 'chat'}`
        + ` at=${typeof value.at === 'number' ? new Date(value.at).toISOString() : 'unknown'}`
        + ` model=${value.model || '(unknown)'}`
        + ` upstream_headers=${formatBridgeMs(value.upstreamHeadersMs)}`
        + ` first_chunk=${formatBridgeMs(value.firstChunkMs)}`
        + ` first_token=${formatBridgeMs(value.firstTokenMs)}`
        + ` body_client=${formatBridgeMs(value.upstreamBodyMs)}`
        + ` gateway_total=${formatBridgeMs(value.gatewayMs)}`
        + ` ok=${value.ok ? 'yes' : 'no'}`
        + ` status=${value.status ?? 0}`
        + (value.error ? ` error=${value.error}` : ''),
    ];
};

export const readModDiagnosticLines = async (): Promise<string[]> => {
    const android = isCapacitorAndroid();
    const lines = [
        `  bridge: ${android ? 'android-native' : (typeof window !== 'undefined' && window.electron?.mods ? 'electron' : 'none')}`,
    ];
    if (android) {
        lines.push(`  ui bridge: mods=${isModsBridgeAvailable() ? 'available' : 'unavailable'} (iOS/electron bridge probe)`);
        let errors: ModErrorEntry[] = [];
        try {
            const parsed: unknown = JSON.parse(getStoredString(ERROR_KEY, '[]'));
            if (Array.isArray(parsed)) errors = parsed as ModErrorEntry[];
        } catch { /* no recorded errors */ }
        lines.push(`  last errors: ${errors.length ? errors.slice(0, 4).map(entry => `${entry.operation}=${entry.error}@${entry.at}`).join(', ') : '(none)'}`);
        try {
            const states = await getAndroidSourceStates();
            lines.push(`  source states: ${Object.entries(states.states).map(([id, state]) => `${id}=${state}`).join(', ') || '(none)'}`);
            lines.push(`  source rows: ${states.sources.length} hasSourceMods=${states.hasSourceMods} onboarding=${states.sourcesOnboarding}`);
        } catch (error) {
            lines.push(`  source states: unavailable (${error instanceof Error ? error.message : String(error)})`);
        }
        try {
            lines.push(...(await withTimeout(
                readWorkBuddyBridgeTimingLines(),
                1800,
                ['  workbuddy bridge timing: (timed out)'],
            )));
        } catch (error) {
            lines.push(`  workbuddy bridge timing: error=${error instanceof Error ? error.message : String(error)}`);
        }
        const catalog = await androidModMarketBridge.getMarketCatalog();
        lines.push(`  market catalog: ${catalog.ok ? `${catalog.catalog.mods.length} mods stale=${catalog.stale} error=${catalog.error ?? '(none)'}` : `unavailable (${catalog.error})`}`);
        try {
            const listed = await withTimeout<Awaited<ReturnType<typeof listAndroidMods>> | null>(
                listAndroidMods(),
                1800,
                null,
            );
            if (!listed) {
                lines.push('  user mod signatures: (timed out)');
            } else {
                const signed = listed.mods
                    .filter(mod => mod.tier === 'user' && mod.signature.status !== 'builtin')
                    .map(mod => sanitizeDiagText(`${mod.id}:${mod.signature.status}`
                        + (mod.signature.reason ? `/${mod.signature.reason}` : '')
                        + (mod.signature.keyId ? `/${mod.signature.keyId}` : '')
                        + (mod.signature.signedAt ? `/${mod.signature.signedAt}` : '')
                        + (mod.signature.detail ? `/${mod.signature.detail}` : '')));
                lines.push(`  user mod signatures: ${signed.length ? signed.join(', ') : '(none)'}`);
            }
        } catch (error) {
            lines.push(`  user mod signatures: unavailable (${error instanceof Error ? error.message : String(error)})`);
        }
        try {
            const raw = getStoredString('mod_market_catalog', '');
            const parsed = raw ? JSON.parse(raw) as { fetchedAt?: number } : null;
            lines.push(`  market cache: stored=${raw ? 'yes' : 'no'} age=${parsed && typeof parsed.fetchedAt === 'number' ? `${Math.round((Date.now() - parsed.fetchedAt) / 1000)}s` : 'n/a'}`);
        } catch {
            lines.push('  market cache: unreadable');
        }
    }
    return lines;
};
