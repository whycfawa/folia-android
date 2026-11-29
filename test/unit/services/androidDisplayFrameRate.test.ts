import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

// test/unit/services/androidDisplayFrameRate.test.ts
// 动画帧率限制不能再锁定系统刷新率；这里用源码断言钉住接入点，避免回归后只能靠用户反馈发现。

const repoRoot = path.resolve(__dirname, '../../..');
const read = (relativePath: string) => readFileSync(path.join(repoRoot, relativePath), 'utf8');

describe('android display frame rate', () => {
    it('only clears the historical system request on startup', () => {
        const service = read('src/services/androidDisplayFrameRate.ts');
        const entry = read('src/index.tsx');

        expect(service).not.toMatch(/export const applyAndroidDisplayFrameRate/);
        expect(service).toMatch(/export const clearAndroidDisplayFrameRateRequest/);
        expect(service).toMatch(/setDisplayFrameRate\(\{ fps: 0 \}\)/);
        expect(service).toMatch(/export const installAndroidDisplayFrameRate[\s\S]*clearAndroidDisplayFrameRateRequest\(\);/);
        expect(entry).toMatch(/installAndroidDisplayFrameRate\(\);/);
    });

    it('does not request a system refresh rate when the visualizer cap changes', () => {
        const store = read('src/stores/useVisualizerSettingsStore.ts');

        expect(store).not.toMatch(/androidDisplayFrameRate/);
        expect(store).toMatch(/handleSetVisualizerFrameRate[\s\S]*?set\(\{ visualizerFrameRate: frameRate \}\);/);
    });

    it('labels clearing the request in diagnostics', () => {
        const service = read('src/services/androidDisplayFrameRate.ts');
        const report = read('src/utils/buildDiagnosticReport.ts');

        expect(service).toMatch(/cleared: true/);
        expect(report).toMatch(/action=\$\{requestAction\}/);
    });
});
