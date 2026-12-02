/**
 * usePageKeyboardShortcuts
 *
 * Runs a handler when a key, with optional modifier keys, is pressed anywhere on the page, for as
 * long as the component is mounted. For keys that should work only while one element has focus,
 * use useKeyboardShortcutHandler.
 *
 * ### Example usage:
 * ```tsx
 * usePageKeyboardShortcuts({
 *     bindings: [
 *         { key: 'k', ctrl: true, preventDefault: true, handler: () => setIsOpen(true) },
 *         { key: 'Escape', handler: () => setIsOpen(false) },
 *     ],
 * });
 * ```
 */

import { useEffect, useRef } from 'react';

type KeyBinding = {
    // KeyboardEvent.key value, compared case-insensitively - e.g. 'k', 'Enter', 'Escape'
    key: string;
    // a modifier is only checked when it is set to true
    ctrl?: boolean;
    meta?: boolean;
    shift?: boolean;
    alt?: boolean;
    preventDefault?: boolean;
    stopPropagation?: boolean;
    handler?: (_event: KeyboardEvent) => void;
};

const usePageKeyboardShortcuts = ({ bindings }: { bindings: KeyBinding[] }) => {
    // Assign every render so the listener always sees the latest closure
    const bindingsRef = useRef(bindings);
    bindingsRef.current = bindings;

    useEffect(() => {
        const handleKeyDown = (event: Event) => {
            // browser autofill fires keydown events that are not KeyboardEvents and have no key
            if (!(event instanceof KeyboardEvent)) return;

            bindingsRef.current.forEach(binding => {
                if (event.key.toLowerCase() !== binding.key.toLowerCase()) return;
                if (binding.ctrl && !event.ctrlKey) return;
                if (binding.meta && !event.metaKey) return;
                if (binding.shift && !event.shiftKey) return;
                if (binding.alt && !event.altKey) return;

                if (binding.preventDefault) event.preventDefault();
                if (binding.stopPropagation) event.stopPropagation();

                binding.handler?.(event);
            });
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);
};

export default usePageKeyboardShortcuts;
