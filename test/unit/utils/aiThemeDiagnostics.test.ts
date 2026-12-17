import { beforeEach, describe, expect, it } from 'vitest';
import {
    clearAiThemeDiagnostics,
    readAiThemeAttempts,
    readFailedAiThemeAttempts,
    readLastAiThemeAttempt,
    recordAiThemeAttempt,
    recordAiThemeSkip,
} from '@/utils/aiThemeDiagnostics';

beforeEach(() => {
    clearAiThemeDiagnostics();
});

describe('aiThemeDiagnostics', () => {
    it('keeps only public fields and rounds the duration', () => {
        recordAiThemeAttempt({
            provider: 'openai', model: 'gpt', trigger: 'manual',
            stage: 'request', ok: true, durationMs: 12.6,
        });
        const last = readLastAiThemeAttempt();
        expect(last).toMatchObject({
            provider: 'openai', model: 'gpt', trigger: 'manual', stage: 'request', ok: true, durationMs: 13,
        });
        expect(last?.status).toBeUndefined();
    });

    it('truncates an over-long error text', () => {
        recordAiThemeAttempt({ provider: 'x', ok: false, error: 'e'.repeat(400), durationMs: 0 });
        expect(readLastAiThemeAttempt()?.error?.length).toBe(301);
    });

    it('separates skips from real failures', () => {
        recordAiThemeSkip('in-flight', 'auto');
        recordAiThemeAttempt({ provider: 'x', ok: false, error: 'boom', durationMs: 5 });
        const attempts = readAiThemeAttempts();
        const skips = attempts.filter(entry => entry.stage === 'skipped');
        expect(skips).toHaveLength(1);
        expect(skips[0]).toMatchObject({ trigger: 'auto', stage: 'skipped', ok: false, error: 'in-flight' });
        expect(readFailedAiThemeAttempts().filter(entry => entry.stage !== 'skipped')).toHaveLength(1);
    });

    it('caps the number of stored entries at twelve', () => {
        for (let index = 0; index < 20; index += 1) {
            recordAiThemeAttempt({ provider: 'x', ok: true, durationMs: index });
        }
        expect(readAiThemeAttempts()).toHaveLength(12);
        expect(readLastAiThemeAttempt()?.durationMs).toBe(19);
    });
});
