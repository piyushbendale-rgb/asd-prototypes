import { useSyncExternalStore } from 'react';
import { eventBus } from '@/hooks/useEventBus';
import { WindowStateType, getWindowItem } from '@/store/windowStore';

// Snapshot function
function getSnapshot<K extends keyof WindowStateType>(key: K): WindowStateType[K] {
    const value = getWindowItem(key);
    return value as WindowStateType[K];
}

// Subscribe function
function subscribe(key: string, callback: () => void) {
    const eventName = key + '_changed';
    const handler = () => callback();

    eventBus.on(eventName, handler);

    return () => eventBus.off(eventName, handler);
}

export default function useSyncExternalWindowStore<K extends keyof WindowStateType>(
    key: K
): WindowStateType[K] {
    return useSyncExternalStore(
        (callback) => subscribe(key, callback),
        () => getSnapshot(key),
        () => getSnapshot(key) // SSR fallback
    );
}
