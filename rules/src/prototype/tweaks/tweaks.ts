// PROTOTYPE: state behind the tweak panel. Each tweak changes what the fake backend answers, so the real
// console components show the matching state (Update Paused bar, empty lists, error snackbar, skeletons).
// Saved per browser in localStorage; nothing here is shared between viewers.
import { useSyncExternalStore } from 'react';
import * as fx from '@/prototype/fixtures';

export type RuleData = 'fixtures' | 'empty';
export type Latency = 'fast' | 'slow';

export type Tweaks = {
    systemStatus: string;
    ruleData: RuleData;
    failRuleRequests: boolean;
    latency: Latency;
    // Signed in as an admin: only admins see admin-only pages such as Generator Settings.
    isAdmin: boolean;
};

export const DEFAULT_TWEAKS: Tweaks = {
    systemStatus: 'Completed',
    ruleData: 'fixtures',
    failRuleRequests: false,
    latency: 'fast',
    isAdmin: true,
};

// Prototype-only labels (the panel is not product UI, so these are not in the translation files).
export const STATUS_OPTIONS: Array<{ value: string; label: string; message: string }> = [
    { value: 'Completed', label: 'Completed (default)', message: 'Completed' },
    { value: 'UpdatesPaused', label: 'Updates paused', message: 'Updates paused' },
    { value: 'QueuedGenerator', label: 'Queued', message: 'Queued' },
    { value: 'RunningGenerator', label: 'Running', message: 'Generating recommendations' },
    { value: 'QueuedForCancellation', label: 'Cancelling', message: 'Queued for cancellation' },
    { value: 'CancelledByUser', label: 'Cancelled by user', message: 'Cancelled by user' },
    { value: 'FailedGenerator', label: 'Failed (generator)', message: 'Generator failed' },
    { value: 'FailedOrchestration', label: 'Failed (orchestration)', message: 'Orchestration failed' },
    { value: 'Unknown', label: 'Unknown', message: 'Unknown' },
];

// The personalizationSettings fields that hold rule lists (settings like generatorSettings stay untouched).
export const RULE_FIELDS = [
    'globalExclusions', 'boostRules', 'contextualGroupings', 'brandRules',
    'similarProductRules', 'crossSellProductRules', 'categoryRules',
];

export const LATENCY_MS: Record<Latency, number> = { fast: 150, slow: 2000 };

const STORAGE_KEY = 'prototype-tweaks';

let current: Tweaks = { ...DEFAULT_TWEAKS };
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

export const getTweaks = (): Tweaks => current;

export const isDefaultTweaks = (tweaks: Tweaks) =>
    (Object.keys(DEFAULT_TWEAKS) as Array<keyof Tweaks>).every((key) => tweaks[key] === DEFAULT_TWEAKS[key]);

export const loadTweaks = (): Tweaks => {
    if (typeof window === 'undefined') return current;
    try {
        const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? 'null');
        // Failing requests is a one-off check, so it never survives a reload (a stuck error banner looks like a bug).
        if (saved && typeof saved === 'object') current = { ...DEFAULT_TWEAKS, ...saved, failRuleRequests: false };
        notify();
    } catch {
        // Storage blocked or corrupt: keep the defaults.
    }
    return current;
};

const applyStatus = (status: string) => {
    const option = STATUS_OPTIONS.find((o) => o.value === status) ?? STATUS_OPTIONS[0];
    // Choosing a status stops any update the prototype is walking through.
    fx.updateRun.startedAt = null;
    fx.systemStatus.overallStatus = option.value;
    fx.systemStatus.message = option.message;
};

export const setTweaks = (next: Tweaks) => {
    current = next;
    notify();
    applyStatus(next.systemStatus);
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...next, failRuleRequests: false }));
    } catch {
        // Not persisted; the tweak still applies until reload.
    }
};

// Called once at app start (before the first fetch) so a reload keeps the chosen state.
export const applyStoredTweaks = () => {
    if (typeof window === 'undefined') return;
    applyStatus(loadTweaks().systemStatus);
};

// Reads one tweak and re-renders when the panel changes it. The server (and the first client render) use the
// default, so hydration matches; the saved value applies right after.
const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};

export const useTweak = <K extends keyof Tweaks>(key: K): Tweaks[K] =>
    useSyncExternalStore(subscribe, () => current[key], () => DEFAULT_TWEAKS[key]);
