// PROTOTYPE: new — slides preview cards to their new place when the ranking changes (FLIP), and fades in
// cards that are new. Positions are measured relative to the container so page scroll doesn't matter.
// Off for prefers-reduced-motion.
import { RefObject, useLayoutEffect, useRef } from 'react';

const EASE = 'cubic-bezier(0.23, 1, 0.32, 1)';

export const useFlip = (containerRef: RefObject<HTMLElement | null>, order: string) => {
    const positions = useRef<Map<string, { x: number; y: number }>>(new Map());

    useLayoutEffect(() => {
        const container = containerRef.current;
        if (!container) return;
        const origin = container.getBoundingClientRect();
        const items = Array.from(container.children) as Array<HTMLElement>;
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const previous = positions.current;

        const next = new Map<string, { x: number; y: number }>();
        items.forEach((item) => {
            const id = item.dataset.pid;
            if (!id) return;
            const rect = item.getBoundingClientRect();
            const now = { x: rect.left - origin.left, y: rect.top - origin.top };
            next.set(id, now);
            if (reduceMotion || previous.size === 0 || typeof item.animate !== 'function') return;
            const before = previous.get(id);
            if (!before) {
                item.animate([{ opacity: 0, transform: 'scale(0.96)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: EASE });
            } else if (before.x !== now.x || before.y !== now.y) {
                item.animate([{ transform: `translate(${before.x - now.x}px, ${before.y - now.y}px)` }, { transform: 'none' }], { duration: 420, easing: EASE });
            }
        });
        positions.current = next;
    }, [containerRef, order]);
};
