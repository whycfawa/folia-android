import { Capacitor, registerPlugin } from '@capacitor/core';
import type { FnMusicBridgeStatus } from '../../../../sources/fnmusic/client/fnmusicTransport';

// 桥操作与答复的形状（Folium 2.0 后 fnmusicTransport 里的这一对不再导出，安卓侧自己留一份）。
type FnMusicBridgeParams = Record<string, unknown>;
type FnMusicBridgeResult =
    | { ok: true; data: unknown; status?: number }
    | { ok: false; status?: number; error?: { code?: string | number; message?: string } };

type FnMusicPlugin = {
    api: (options: { operation: string; params?: Record<string, unknown> }) => Promise<FnMusicBridgeResult>;
};

const FnMusic = registerPlugin<FnMusicPlugin>('FoliaFnMusic');

// src/services/fnmusicAndroidBridge.ts
// 飞牛音乐在安卓没有 Electron 主进程：这里把同一套桥操作（getStatus / login / logout / request /
// stream）转给原生插件 FoliaFnMusic。原生侧负责 Cookie、CORS、自签名证书与 127.0.0.1 回环代理，
// 渲染层照旧只发操作，地址与 token 不进页面。

// 回环代理的封面端点（封面要它）：登录后由 getStatus 给出，没配置时为 null。放在 window 上，
// 让封面地址工具按模组 id 找到当前进程的代理端口，而不用把平台规则写进通用工具。
const rememberCoverEndpoint = (proxyBase: string | null): void => {
    if (typeof window === 'undefined') return;
    const target = window as Window & { __foliaModMediaCoverEndpoints?: Record<string, string> };
    const endpoints = { ...(target.__foliaModMediaCoverEndpoints ?? {}) };
    if (proxyBase) endpoints.fnmusic = `${proxyBase.replace(/\/+$/, '')}/cover`;
    else delete endpoints.fnmusic;
    target.__foliaModMediaCoverEndpoints = endpoints;
};

const call = async (operation: string, params: FnMusicBridgeParams): Promise<FnMusicBridgeResult> => {
    const result = await FnMusic.api({ operation, params: params as Record<string, unknown> });
    if (operation === 'getStatus' && result.ok) {
        const status = result.data as FnMusicBridgeStatus | null;
        const proxyBase = (status as unknown as { proxyBase?: unknown } | null)?.proxyBase;
        rememberCoverEndpoint(typeof proxyBase === 'string' && proxyBase ? proxyBase : null);
    }
    return result;
};

export const installFnMusicAndroidBridge = (): void => {
    if (Capacitor.getPlatform() !== 'android' || typeof window === 'undefined') return;
    const target = window as Window & { foliaFnMusicRequest?: typeof call };
    if (typeof target.foliaFnMusicRequest === 'function') return;
    target.foliaFnMusicRequest = call;
    // 预热一次状态：已经登录过的机器不必等用户打开账号页才知道代理地址。
    void call('getStatus', {}).catch(error => {
        console.warn('[FnMusic] Android bridge status failed', error);
    });
};
