import { useSyncExternalStore } from 'react';
import { eventBus } from '@/hooks/useEventBus';
import { getWindowItem } from '@/store/windowStore';
/**
 * useIsHighlighted — Per - item subscription that returns a boolean for whether the item's slotCounter
    * falls within the current selection range.Uses useSyncExternalStore with a boolean selector
    * so only items whose highlight state changes re - render(not all 5000 items).
    * The slotCounter is captured in the closure of the snapshot function, which is what makes
    * Object.is comparison work — React compares `true` vs`true`(primitives), not object references.
 */

export const useIsHighlighted = (slotCounter: number): boolean =>
    useSyncExternalStore(
        (callback) => {
            const handler = () => callback();
            eventBus.on('selectedSlotRange_changed', handler);
            return () => eventBus.off('selectedSlotRange_changed', handler);
        },
        () => {
            const range = getWindowItem('selectedSlotRange');
            return !!range && slotCounter >= range.start && slotCounter <= range.end;
        },
    );
