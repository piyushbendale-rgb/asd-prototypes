import { useVirtualizer, VirtualItem } from '@tanstack/react-virtual';
import { useEffect, useLayoutEffect, useMemo, useRef, useState, useCallback } from 'react';

/**
 * A highly reusable hook that encapsulates the complex logic for a responsive, virtualized, infinite-scrolling grid.
 * It handles container resizing, chunking linear items into rows, virtualization math, and detecting when to fetch more data.
 *
 * PERF NOTES (read before touching this file):
 * - Row identity (`getItemKey`) is derived from the actual items in the row, NOT the row's position.
 *   If the caller's `items` array can reorder (drag/pin/sort), keying by index makes TanStack reuse a
 *   *stale measured height* for whatever now sits at that position -> visible jump right after reorder.
 * - `gap` is handed to TanStack Virtual's own `gap` option instead of being hand-rolled into
 *   `estimateSize` + a hardcoded CSS `paddingBottom`. Two sources of truth for spacing = drift = extra
 *   remeasure/correction on every row.
 * - `getScrollElement` / `estimateSize` / `getItemKey` are all `useCallback`'d. TanStack docs call this
 *   out explicitly for `getItemKey`; the same logic applies to the others - a fresh function identity every
 *   render makes the virtualizer treat options as "changed" more than necessary.
 *
 * @example
 * // 1. Define your item type
 * type MyItem = { id: string; name: string };
 *
 * // 2. Call the hook, explicitly passing your generic type <MyItem> so `chunkedRowsList` is typed correctly:
 * const {
 *     containerRef,
 *     virtualItems,
 *     totalSize,
 *     measureElement,
 *     chunkedRowsList
 * } = useInfiniteVirtualGrid<MyItem>({
 *     items: myLinearArrayOfItems,
 *     hasNextPage: true,
 *     isLoading: isApiLoading,
 *     onLoadMore: () => fetchNextPage(),
 *     minCardWidth: 295,
 *     gap: 8,
 *     estimateItemSize: 380
 * });
 *
 * // 3. Render your VirtualScrollContainer, looping over `virtualItems`.
 * // Access the typed items via `chunkedRowsList[virtualRow.index]`
 */

export interface UseInfiniteVirtualGridProps<T> {
    /**
     * The flat, 1-dimensional array of items you want to render in the grid.
     * The hook will automatically chunk this flat array into rows based on the container width.
     */
    items: T[];

    /**
     * Boolean flag from your API/Redux state indicating if there is more data to load.
     * If true, the hook reserves a slot at the very bottom for a loading spinner.
     */
    hasNextPage: boolean;

    /**
     * Boolean flag indicating if an API request is currently in flight.
     * We use this to prevent dispatching 50 identical API requests while the user is violently scrolling.
     */
    isLoading: boolean;

    /**
     * The function that fires when the user scrolls to the bottom of the list.
     * Typically dispatches a Redux action to increment the page (e.g., `setPage(page + 1)`).
     */
    onLoadMore: () => void;

    /**
     * The function that fires when the user scrolls
     * Typically dispatches a Redux action to set current visible page (e.g., `setVisiblePage(page)`).
     */
    setVisiblePage?: (_page: number) => void;

    /**
     * The minimum width (in pixels) you want each card to be.
     * The grid will dynamically calculate how many columns fit based on this number. Defaults to 295.
     */
    minCardWidth?: number;

    /**
     * The spacing (in pixels) between cards and rows. Defaults to 8.
     * This is now passed straight through to TanStack Virtual's own `gap` option - make sure your
     * row's CSS doesn't ALSO add margin/padding for row-to-row spacing, or you'll double it up.
     */
    gap?: number;

    /**
     * A rough estimate of the height (in pixels) of each row.
     * TanStack Virtual needs this to calculate scrollbar height *before* everything actually renders.
     * TanStack's own guidance: bias this toward the LARGEST row you expect, not the average - overestimating
     * shrinks a row after measurement (cheap, no scroll-position correction needed on backward scroll by
     * default); underestimating grows it (needs a correction). Defaults to 380.
     */
    estimateItemSize?: number;

    /**
     * An estimate for the height of the loading spinner row at the bottom. Defaults to 64.
     * Keep whatever you render for this row's REAL DOM height equal to this number at all times
     * (see Products.tsx notes) - if the real height flips between two values as `isLoading` toggles,
     * that row gets remeasured (and the scroll position corrected) right as the user hits the bottom,
     * which is exactly when they'll see it.
     */
    estimateLoaderSize?: number;

    /**
     * How many rows to render off-screen (above and below the visible area).
     * Higher = fewer blank flashes on fast scroll, but more mounted DOM/measurement work per scroll frame.
     * Community reports on dynamic-height lists consistently point the other way from what you'd guess:
     * large overscan (20-50) tends to make jumpiness WORSE, not better, because more items are entering the
     * measurement pipeline per frame. Start low and raise only if you see blank flashes. Defaults are lower
     * than before for this reason - tune with DevTools, not by feel.
     */
    overscan?: number;
}

export interface UseInfiniteVirtualGridReturn<T> {
    /**
     * You MUST attach this ref to the DOM element wrapping your list (e.g., `<VirtualScrollContainer ref={containerRef}>`).
     * It allows us to measure the container width and attach scroll listeners.
     */
    containerRef: React.RefObject<HTMLDivElement | null>;

    /**
     * The actual array of rows you should loop over in your JSX.
     * These are ONLY the rows currently visible on the screen (plus the overscan buffer).
     */
    virtualItems: VirtualItem[];

    /**
     * The total calculated height of all items combined (including off-screen ones).
     * You must apply this as the `height` to your inner wrapper so the browser scrollbar sizes correctly.
     */
    totalSize: number;

    /**
     * A callback you MUST attach as a `ref` to every rendered row.
     * It allows TanStack Virtual to dynamically measure the real height of rows once they hit the DOM.
     */
    measureElement: (_element: Element | null) => void;

    /**
     * The dynamically calculated number of columns that currently fit in the container.
     */
    columnsCount: number;

    /**
     * The dynamically calculated exact width (in pixels) each card should be to perfectly fill the row.
     */
    dynamicCardWidth: number;

    /**
     * The `items` array you passed in, but sliced up into an array of rows (arrays).
     * e.g., If you passed [1, 2, 3, 4] and columnsCount is 2, this is [[1, 2], [3, 4]].
     */
    chunkedRowsList: T[][];

    /**
     * Whether the user is actively scrolling. Use this to disable pointer-events on the
     * scroll container during scroll to prevent the browser from doing expensive hit-testing
     * on hundreds of virtualized DOM nodes.
     */
    isScrolling: boolean;

    /**
     * The raw TanStack Virtualizer instance. Expose this so consumers can call
     * `.measure()` or `.resizeItem()` to force layout cache invalidation when
     * a card's height changes on the fly (e.g. expand/collapse toggles).
     */
    virtualizerInstance: ReturnType<typeof useVirtualizer<HTMLDivElement, Element>>;
}

export function useInfiniteVirtualGrid<T>(
    {
        items,
        hasNextPage,
        isLoading,
        onLoadMore,
        setVisiblePage,
        minCardWidth = 295,
        gap = 8,
        estimateItemSize = 380,
        estimateLoaderSize = 64,
        overscan,
    }: UseInfiniteVirtualGridProps<T>
): UseInfiniteVirtualGridReturn<T> {
    const containerRef = useRef<HTMLDivElement>(null);
    const [containerWidth, setContainerWidth] = useState(0);

    // ---------------------------------------------------------------------------
    // 1. RESPONSIVE GRID CALCULATION
    // ---------------------------------------------------------------------------
    // FIX: useLayoutEffect (not useEffect) + a synchronous getBoundingClientRect() read
    // on mount. The old version waited for the async ResizeObserver callback, so the
    // very first paint happened with containerWidth=0 -> columnsCount snapped to 1 ->
    // dynamicCardWidth computed as 0 (or negative once the width>0 guard below is added)
    // -> cards render tiny/zero-width for one frame, then jump to full size once the
    // observer fires. That's a real, visible "jump on load", not a scrolling artifact.
    //
    // FIX: rAF-throttled + epsilon-guarded state updates. ResizeObserver fires on every
    // intermediate width during a CSS transition (side panel opening, drawer animating).
    // Each fire previously called `setContainerWidth`, which re-triggers the row chunking
    // memo AND recreates the virtualizer's row count/estimate - i.e. 10-15 wasted
    // re-renders over one 200ms drawer animation, right when you can least afford them.
    useLayoutEffect(() => {
        const node = containerRef.current;
        if (!node) return;

        setContainerWidth(node.getBoundingClientRect().width);

        let frame: number;
        const resizeObserver = new ResizeObserver((entries) => {
            const width = entries[0].contentRect.width;
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                setContainerWidth((prev) => (Math.abs(prev - width) < 1 ? prev : width));
            });
        });
        resizeObserver.observe(node);
        return () => {
            cancelAnimationFrame(frame);
            resizeObserver.disconnect();
        };
    }, []);

    // FIX: explicit containerWidth===0 guard instead of relying on `Math.max(1, ...) || 4`
    // (that `|| 4` was dead code - Math.max(1, x) can never be falsy, so it never ran).
    // Without this guard, dynamicCardWidth math below can even go negative at width 0.
    const columnsCount = containerWidth === 0
        ? 1
        : Math.max(1, Math.floor((containerWidth + gap) / (minCardWidth + gap)));

    const dynamicCardWidth = containerWidth === 0
        ? minCardWidth
        : Math.floor((containerWidth - (columnsCount - 1) * gap) / columnsCount);

    // TanStack Virtual only understands "rows", not "grids".
    // To make a grid, we take the flat 1D array of items and slice it into a 2D array of rows.
    // E.g., [A, B, C, D] with 2 columns becomes [[A, B], [C, D]].
    const chunkedRowsList = useMemo(() => {
        const rows: T[][] = [];
        for (let i = 0; i < items.length; i += columnsCount) {
            rows.push(items.slice(i, i + columnsCount));
        }
        return rows;
    }, [items, columnsCount]);

    // ---------------------------------------------------------------------------
    // 2. TANSTACK VIRTUALIZATION SETUP
    // ---------------------------------------------------------------------------
    // We add +1 to the total count if there is a next page. This extra "fake" row
    // acts as the placeholder for our loading spinner at the bottom of the list.
    const rowCount = hasNextPage ? chunkedRowsList.length + 1 : chunkedRowsList.length;

    // FIX: stable references. TanStack's own docs call out memoizing getItemKey "to avoid
    // unnecessary recalculations" - the same reasoning applies to getScrollElement and
    // estimateSize, which were previously new closures on every single render of the
    // consuming component (i.e. on every scroll tick, since that component re-renders
    // as virtualItems changes).
    const getScrollElement = useCallback(() => containerRef.current, []);

    const estimateSize = useCallback(
        (index: number) => (index === chunkedRowsList.length ? estimateLoaderSize : estimateItemSize),
        [chunkedRowsList.length, estimateItemSize, estimateLoaderSize]
    );

    // FIX: key rows by CONTENT, not position. Default TanStack behavior keys by index, which
    // is fine for a strictly-append-only list. It quietly breaks the moment `items` can
    // reorder - e.g. pinning/slotting a product in a merchandising editor like this one - because
    // the size cache is addressed by row index, so a previously-measured height for "row 3" gets
    // applied to whatever content now lands in row 3 after the reorder. That mismatch is what
    // you see as a jump.
    // NOTE: this only helps as much as each item's own `.key` is itself stable. If any item type
    // in your flat list derives its key from its array index (rather than a real id), reordering
    // will still be unstable for that item type - fix the key at the source for full protection.
    const getItemKey = useCallback(
        (index: number) => {
            const row = chunkedRowsList[index];
            if (!row) return `__loader_row_${index}`;
            return row.map((rowItem: any) => rowItem?.key ?? rowItem?.id ?? index).join('|');
        },
        [chunkedRowsList]
    );

    const rowVirtualizer = useVirtualizer({
        count: rowCount,
        getScrollElement,
        // FIX: no more manual `+ gap` here - gap is now a first-class virtualizer option below,
        // so there's a single source of truth for row spacing instead of two that can drift.
        estimateSize,
        getItemKey,
        gap,
        overscan: overscan ?? 1,
        scrollPaddingStart: 4,
        scrollPaddingEnd: 4,
    });

    // TanStack's default rule, plus: skip corrections past max scroll. The browser clamps them without a
    // scroll event, so TanStack's offset drifts from scrollTop -> blank viewport until the user scrolls.
    rowVirtualizer.shouldAdjustScrollPositionOnItemSizeChange = (item, delta, instance) => {
        const node = containerRef.current;
        const offset = instance.scrollOffset ?? 0;
        return !!node
            && offset + delta <= node.scrollHeight - node.clientHeight
            && item.start < offset
            && (!instance.itemSizeCache.has(item.key) || instance.scrollDirection !== 'backward');
    };

    const virtualItems = rowVirtualizer.getVirtualItems();

    // We track the index of the very last item currently visible on the screen.
    // If you are looking at rows 10-15, lastItemIndex will be 15.
    const lastItemIndex = virtualItems.length > 0
        ? virtualItems[virtualItems.length - 1].index
        : -1;

    // ---------------------------------------------------------------------------
    // 3. INFINITE SCROLL / LOAD MORE LOGIC
    // ---------------------------------------------------------------------------
    // "isFetchingRef" acts as a strict guard. When a user reaches the bottom, React might
    // fire the scroll event 10+ times in a millisecond. This ref ensures we only dispatch
    // exactly ONE request, and completely lock the system until the API returns (isLoading=false).
    const isFetchingRef = useRef(false);

    // Unlock the guard ONLY when the API finishes loading.
    useEffect(() => {
        if (!isLoading) {
            isFetchingRef.current = false;
        }
    }, [isLoading]);

    const loadMoreStable = useCallback(onLoadMore, [onLoadMore]);

    // This effect runs constantly as the user scrolls.
    // It checks if the last visible item on screen is the absolute last item in our data.
    useEffect(() => {
        if (isFetchingRef.current) return; // Guard: Already fetching, ignore scroll
        if (lastItemIndex < 0) return;     // Guard: Nothing rendered yet
        if (!hasNextPage || isLoading) return; // Guard: No more pages, or currently loading
        if (chunkedRowsList.length === 0) return; // Guard: Initial load (handled elsewhere)

        // If the last item on screen is NOT the last item in our data, the user hasn't
        // reached the bottom yet, so do nothing.
        if (lastItemIndex < chunkedRowsList.length - 1) return;

        // USER REACHED THE BOTTOM! Lock the guard and trigger the fetch.
        isFetchingRef.current = true;
        loadMoreStable();
    }, [
        lastItemIndex,
        hasNextPage,
        isLoading,
        chunkedRowsList.length,
        loadMoreStable,
    ]);

    const previousPageRef = useRef<number | undefined>(undefined);
    useEffect(() => {
        if (!setVisiblePage || !virtualItems.length) return;

        // Use the last visible product (or first visible if that's your preference)
        const lastRow = virtualItems[virtualItems.length - 1];

        const lastProductIndex = Math.min(
            (lastRow.index + 1) * columnsCount - 1,
            items.length - 1
        );

        // 100 is default page size for the Search API. We can make this configurable if we ever need to support different page sizes.
        const visiblePage = Math.floor(lastProductIndex / 100) + 1;

        if (previousPageRef.current === visiblePage) return;

        previousPageRef.current = visiblePage;
        setVisiblePage(visiblePage);
    }, [virtualItems, columnsCount, items.length, setVisiblePage]);

    return {
        containerRef,
        virtualItems,
        totalSize: rowVirtualizer.getTotalSize(),
        measureElement: rowVirtualizer.measureElement,
        columnsCount,
        dynamicCardWidth,
        chunkedRowsList,
        isScrolling: rowVirtualizer.isScrolling,
        virtualizerInstance: rowVirtualizer,
    };
}
