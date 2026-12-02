/**
 * useKeyboardShortcutHandler
 *
 * Returns a handler to use as one element's `onKeyDown`: it runs a binding's handler when its key,
 * with optional modifier keys, is pressed while that element has focus. A binding without a handler
 * only blocks the key's default action. For keys that should work anywhere on the page, use
 * usePageKeyboardShortcuts.
 *
 * ### Example usage:
 * ```tsx
 * const handleLabelKeyDown = useKeyboardShortcutHandler({
 *     bindings: [
 *         { key: 'Enter', handler: handleSave },
 *         { key: 'Escape', handler: handleClose },
 *     ],
 * });
 * <TextField onKeyDown={handleLabelKeyDown} />
 * ```
 */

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
    handler?: (_event: React.KeyboardEvent) => void;
};

const useKeyboardShortcutHandler = ({ bindings }: { bindings: KeyBinding[] }) =>
    (event: React.KeyboardEvent) => {
        bindings.forEach(binding => {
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

export default useKeyboardShortcutHandler;
