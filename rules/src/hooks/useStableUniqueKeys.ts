import { useRef } from 'react';

/**
 * useStableUniqueKeys Hook
 *
 * Generates a stable, unique key (UUID) for each object in the given array.
 * - The same object always gets the same key.
 * - Useful when items don’t have built-in IDs and are reordered (e.g., drag-and-drop).
 * 
 * @param items - An array of objects (must have consistent references across renders)
 * @returns Array of stable string keys (same length & order as input)
 */
export function useStableUniqueKeys<T extends object>(items: T[]): string[] {
    // useRef holds a WeakMap that survives across renders
    // WeakMap links each object to a UUID (acts like a name tag)
    // WeakMap is used instead of a regular Map because:
    // - It uses object references as keys (not strings or numbers)
    // - It doesn't prevent garbage collection of unused items
    const keyMapRef = useRef<WeakMap<T, string>>(new WeakMap());

    return items.map(item => {
        // Check if this object has already been assigned a key
        if (!keyMapRef.current.has(item)) {
            // If not, assign a new random UUID and store it
            keyMapRef.current.set(item, crypto.randomUUID());
        }

        // At this point, the object definitely has a key, so we return it
        // The non-null assertion (!) is safe because we just set it above
        return keyMapRef.current.get(item)!;
    });
}
