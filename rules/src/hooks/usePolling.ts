/**
 * React hook wrapper for the polling utility.
 * Handles component lifecycle — starts/stops polling with `enabled`,
 * and cleans up automatically on unmount.
 */
import { useEffect, useCallback, useRef } from 'react';
import { startPolling, stopPolling, PollingOptions } from '@/utils/polling';

export interface UsePollingOptions extends Omit<PollingOptions, 'key'> {
    key?: string;
    /** Controls whether polling is active. Default: false */
    enabled?: boolean;
}

export function usePolling(options: UsePollingOptions) {
    // Assign every render to avoid stale closures in callbacks
    const optionsRef = useRef(options);
    optionsRef.current = options;

    // Stable key for the lifetime of this hook instance
    const pollingKey = useRef(
        options.key ?? `usePolling_${Math.random().toString(36).substring(2, 9)}`
    ).current;

    const start = useCallback(() => {
        startPolling({
            ...optionsRef.current,
            key: pollingKey,
            // Route through ref so callbacks always see the latest closure
            pollingFn: (ctx) => optionsRef.current.pollingFn(ctx),
            onStop: (reason) => optionsRef.current.onStop?.(reason),
        });
    }, [pollingKey]);

    const stop = useCallback(() => {
        stopPolling(pollingKey);
    }, [pollingKey]);

    useEffect(() => {
        options.enabled ? start() : stop();
        return () => stop();
    }, [options.enabled, start, stop]);

    return { start, stop, pollingKey };
}
