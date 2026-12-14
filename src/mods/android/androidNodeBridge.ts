import { registerPlugin } from '@capacitor/core';
import type { ModRpcMessage } from '../types';

// src/mods/android/androidNodeBridge.ts
// Renderer side of the embedded Node host. `FoliaNode` is a small Capacitor plugin: it starts
// node once, exposes the loopback port, and forwards rpc calls plus the main entries' rpc.send
// messages. Only the transport lives here; the main API itself is in assets/node/modHost.cjs.

type NodeEvent = {
    seq: number;
    modId: string;
    name: string;
    json: string;
};

interface FoliaNodePlugin {
    status(): Promise<{ running?: boolean; port?: number; error?: string; version?: string }>;
    rpc(options: { modId: string; name: string; argsJson: string }): Promise<{ ok?: boolean; result?: unknown; error?: string }>;
    events(options: { since: number }): Promise<{ events?: NodeEvent[]; next?: number; error?: string }>;
    reload(): Promise<{ ok?: boolean }>;
}

const FoliaNode = registerPlugin<FoliaNodePlugin>('FoliaNode');

const listeners = new Set<(message: ModRpcMessage) => void>();
let nextSequence = 0;
let timer: ReturnType<typeof setTimeout> | null = null;
let polling = false;

const schedule = (delayMs: number) => {
    if (timer !== null || listeners.size === 0) return;
    timer = setTimeout(() => {
        timer = null;
        void poll();
    }, delayMs);
};

const poll = async () => {
    if (polling || listeners.size === 0) return;
    polling = true;
    try {
        const answer = await FoliaNode.events({ since: nextSequence });
        const events = Array.isArray(answer?.events) ? answer.events : [];
        for (const event of events) {
            if (!event || typeof event.modId !== 'string' || typeof event.name !== 'string' || typeof event.json !== 'string') continue;
            for (const listener of Array.from(listeners)) {
                try {
                    listener({ modId: event.modId, name: event.name, json: event.json });
                } catch (error) {
                    console.warn('[FoliaNode] rpc listener failed', error);
                }
            }
        }
        if (typeof answer?.next === 'number' && Number.isFinite(answer.next)) nextSequence = answer.next;
        schedule(350);
    } catch (error) {
        console.warn('[FoliaNode] event poll failed', error);
        schedule(1500);
    } finally {
        polling = false;
    }
};

export const androidNodeRpc = async (
    modId: string,
    name: string,
    args: unknown[],
): Promise<{ ok: boolean; result?: unknown; error?: string }> => {
    try {
        const answer = await FoliaNode.rpc({ modId, name, argsJson: JSON.stringify(args) });
        return {
            ok: answer?.ok === true,
            result: answer?.result,
            error: typeof answer?.error === 'string' ? answer.error : undefined,
        };
    } catch (error) {
        return { ok: false, error: error instanceof Error ? error.message : String(error) };
    }
};

export const subscribeAndroidNodeRpc = (listener: (message: ModRpcMessage) => void): (() => void) => {
    listeners.add(listener);
    schedule(0);
    let removed = false;
    return () => {
        if (removed) return;
        removed = true;
        listeners.delete(listener);
        if (listeners.size === 0 && timer !== null) {
            clearTimeout(timer);
            timer = null;
        }
    };
};

export const androidNodeStatus = () => FoliaNode.status();
