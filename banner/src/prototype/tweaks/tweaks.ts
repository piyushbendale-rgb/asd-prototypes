// PROTOTYPE: state behind the tweak panel. Each tweak changes what the fake backend answers, so the real
// console components show the matching state (empty list, limit reached, error snackbar, skeletons).
// Saved per browser in localStorage; nothing here is shared between viewers.
import { useSyncExternalStore } from 'react';

export type BannerData = 'fixtures' | 'worst' | 'empty' | 'max';
export type AssetData = 'fixtures' | 'empty';
export type Latency = 'fast' | 'slow';

export type Tweaks = {
    bannerData: BannerData;
    assetData: AssetData;
    failBannerRequests: boolean;
    latency: Latency;
};

export const DEFAULT_TWEAKS: Tweaks = {
    bannerData: 'fixtures',
    assetData: 'fixtures',
    failBannerRequests: false,
    latency: 'fast',
};

export const LATENCY_MS: Record<Latency, number> = { fast: 150, slow: 2000 };

const STORAGE_KEY = 'prototype-banner-tweaks';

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
        // Failing requests is a one-off check, so it never survives a reload (a stuck error looks like a bug).
        if (saved && typeof saved === 'object') current = { ...DEFAULT_TWEAKS, ...saved, failBannerRequests: false };
        notify();
    } catch {
        // Storage blocked or corrupt: keep the defaults.
    }
    return current;
};

export const setTweaks = (next: Tweaks) => {
    current = next;
    notify();
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...next, failBannerRequests: false }));
    } catch {
        // Not persisted; the tweak still applies until reload.
    }
};

// Called once at app start (before the first fetch) so a reload keeps the chosen state.
export const applyStoredTweaks = () => {
    if (typeof window === 'undefined') return;
    loadTweaks();
};

const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};

// Reads one tweak and re-renders when the panel changes it. The server (and the first client render) use the
// default, so hydration matches; the saved value applies right after.
export const useTweak = <K extends keyof Tweaks>(key: K): Tweaks[K] =>
    useSyncExternalStore(subscribe, () => current[key], () => DEFAULT_TWEAKS[key]);
