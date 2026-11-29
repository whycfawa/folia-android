// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const api = vi.hoisted(() => vi.fn());

vi.mock('@capacitor/core', () => ({
    Capacitor: { getPlatform: () => 'android' },
    registerPlugin: () => ({ api }),
}));

import { installFnMusicAndroidBridge } from '../../../src/services/onlineMusic/fnmusic/fnmusicAndroidBridge';
import { getSizedCoverUrl } from '../../../src/utils/coverUrl';

// test/unit/fnmusic/fnmusicAndroidBridge.test.ts
// 安卓没有 Electron 的 folia-mod:// 协议：原生桥从 getStatus 拿到回环代理端点后，封面地址必须改用这个端点。

type TestWindow = Window & {
    foliaFnMusicRequest?: unknown;
    __foliaModMediaCoverEndpoints?: Record<string, string>;
};

beforeEach(() => {
    api.mockReset();
    api.mockResolvedValue({
        ok: true,
        data: { proxyBase: 'http://127.0.0.1:4321/token123/' },
    });
    delete (window as unknown as TestWindow).foliaFnMusicRequest;
    delete (window as unknown as TestWindow).__foliaModMediaCoverEndpoints;
});

afterEach(() => {
    delete (window as unknown as TestWindow).foliaFnMusicRequest;
    delete (window as unknown as TestWindow).__foliaModMediaCoverEndpoints;
});

describe('fnmusic Android cover bridge', () => {
    it('publishes the loopback cover endpoint returned by getStatus', async () => {
        installFnMusicAndroidBridge();
        await vi.waitFor(() => {
            expect((window as unknown as TestWindow).__foliaModMediaCoverEndpoints?.fnmusic)
                .toBe('http://127.0.0.1:4321/token123/cover');
        });

        expect(getSizedCoverUrl('folia-mod://fnmusic/_media/cover?coverId=cover-123&size=300', 512))
            .toBe('http://127.0.0.1:4321/token123/cover?coverId=cover-123&size=512');
    });
});
