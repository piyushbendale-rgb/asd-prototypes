import { useCallback, useRef } from 'react';
import { setWindowItem } from '@/store/windowStore';
/**
 * useIndexRangeSelection — Manages the selection lifecycle (click-to-start, click-to-complete, hover preview).
 * Writes the current range to windowStore via `selectedSlotRange` so items can react independently.
 * No React state is used for hover — only windowStore writes, which fire eventBus events.
 *
**/

export const useIndexRangeSelection = (
    {
        isEnabled,
        onRangeStart,
        onRangeComplete,
    }: {
        isEnabled: boolean;
        onRangeStart?: (_index: number) => void;
        onRangeComplete?: (_startIndex: number, _endIndex: number) => void;
    }
) => {
    const startIndexRef = useRef<number | null>(null);
    const currentHoverIndexRef = useRef<number | null>(null);
    const isSelectionCompleteRef = useRef(false);

    // Keep latest callbacks in refs to avoid breaking memoization in parent components
    const onStartRef = useRef(onRangeStart);
    const onCompleteRef = useRef(onRangeComplete);
    onStartRef.current = onRangeStart;
    onCompleteRef.current = onRangeComplete;

    // Reset internal state if selection mode is toggled off externally
    const prevIsEnabledRef = useRef(isEnabled);
    if (prevIsEnabledRef.current !== isEnabled) {
        prevIsEnabledRef.current = isEnabled;
        if (!isEnabled) {
            startIndexRef.current = null;
            currentHoverIndexRef.current = null;
            isSelectionCompleteRef.current = false;
            setWindowItem('selectedSlotRange', null);
        }
    }

    const setRange = (a: number, b: number) => {
        setWindowItem('selectedSlotRange', {
            start: Math.min(a, b),
            end: Math.max(a, b),
        });
    };

    const handleClick = useCallback((index: number) => {
        if (!isEnabled) return;

        // Scenario 1: User already finished a selection -> treat this click as starting a brand new one
        if (isSelectionCompleteRef.current) {
            isSelectionCompleteRef.current = false;
            startIndexRef.current = index;
            currentHoverIndexRef.current = index;

            setRange(index, index);
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    onStartRef.current?.(index);
                });
            });
            return;
        }

        // Scenario 2: First click (Start selection)
        if (startIndexRef.current === null) {
            startIndexRef.current = index;
            currentHoverIndexRef.current = index;

            setRange(index, index);
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    onStartRef.current?.(index);
                });
            });

        }
        // Scenario 3: Second click (Finalize and complete range)
        else {
            const start = Math.min(startIndexRef.current, index);
            const end = Math.max(startIndexRef.current, index);

            isSelectionCompleteRef.current = true;
            setRange(start, end);
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    onCompleteRef.current?.(start, end);
                });
            });
        }
    }, [isEnabled]);

    const handleHover = useCallback((index: number) => {
        if (!isEnabled || startIndexRef.current === null || isSelectionCompleteRef.current) return;

        currentHoverIndexRef.current = index;
        setRange(startIndexRef.current, index);
    }, [isEnabled]);

    return { handleClick, handleHover };
};
