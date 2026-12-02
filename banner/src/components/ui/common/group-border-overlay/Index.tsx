/**
 * GroupBorderOverlay
 * * ⚠️ THIS ENTIRE COMPONENT IS VIBE-CODED. 
 * The DOM traversal, bounding-box math, row-snapping heuristics, and polygon 
 * tracing were forged by pure intuition, not formal geometry. It works 
 * beautifully for standard grids, but if the shapes start looking cursed, 
 * check your layout structure first.
 * * * How it works:
 * 1. Element Discovery: Finds target DOM elements inside the container using `data-item-index`.
 * 2. Spatial Grouping: Measures bounding rects and groups elements into logical "rows" based on a snap threshold, adding padding.
 * 3. Tracing: Walks the outer edges of these rows (top-to-bottom on the right, bottom-to-top on the left) to build a polygon outline.
 * 4. Smoothing: Deduplicates overlapping points and calculates bezier curves to round out the corners of the path.
 * 5. Rendering & Reactivity: Draws the final dashed paths onto an absolutely positioned SVG overlay. Uses `ResizeObserver` and `MutationObserver` to instantly recalculate layouts if the DOM or window changes.
 *
 * Requires: 
 * - Items inside the container must have `data-item-index="<index>"` attributes.
 * - The wrapping container must have `position: relative`.
 *
 * @example
 * <div style={{ position: 'relative' }}>
 * <GroupBorderOverlay
 * groups={[[0, 1, 2], [3, 4]]}
 * colors={['#FF0000', '#00FF00']}
 * activeIndex={0}
 * />
 * <div data-item-index="0">Item 1</div>
 * <div data-item-index="1">Item 2</div>
 * <div data-item-index="2">Item 3</div>
 * <div data-item-index="3">Item 4</div>
 * <div data-item-index="4">Item 5</div>
 * </div>
 */

import React, { useEffect, useRef, useState } from 'react';
import { TooltipWrapper } from '@/components/ui/common/group-border-overlay/styles/Index.style';

type Row = { top: number; bottom: number; left: number; right: number };
type Point = { x: number; y: number };
type Polygon = { path: string; color: string; groupIndex: number };

const PADDING = 4;
const RADIUS = 8;
const ROW_SNAP = 10;
const MIN_CONTENT_WIDTH = 100;
const MIN_CONTENT_HEIGHT = 50;

function buildRows(els: HTMLElement[], container: HTMLElement): Row[] {
    const base = container.getBoundingClientRect();
    const rows: Row[] = [];

    for (const el of els) {
        const r = el.getBoundingClientRect();
        const top = r.top - base.top + container.scrollTop;
        const left = r.left - base.left + container.scrollLeft;
        const bottom = top + r.height;
        const right = left + r.width;

        const existing = rows.find(row => Math.abs(row.top - top) < ROW_SNAP);
        if (existing) {
            existing.left = Math.min(existing.left, left);
            existing.right = Math.max(existing.right, right);
            existing.bottom = Math.max(existing.bottom, bottom);
        } else {
            rows.push({ top, bottom, left, right });
        }
    }

    rows.sort((a, b) => a.top - b.top);
    rows.forEach(r => {
        r.top -= PADDING;
        r.bottom += PADDING;
        r.left -= PADDING;
        r.right += PADDING;
    });

    return rows;
}

function traceOutline(rows: Row[]): Point[] {
    const n = rows.length;
    if (n === 0) return [];
    if (n === 1) {
        const r = rows[0];
        return [
            { x: r.left, y: r.top },
            { x: r.right, y: r.top },
            { x: r.right, y: r.bottom },
            { x: r.left, y: r.bottom }
        ];
    }

    const pts: Point[] = [
        { x: rows[0].left, y: rows[0].top },
        { x: rows[0].right, y: rows[0].top },
    ];

    for (let i = 0; i < n; i++) {
        pts.push({ x: rows[i].right, y: rows[i].bottom });

        if (i < n - 1) {
            const [cur, nxt] = [rows[i], rows[i + 1]];

            if (nxt.right < cur.right) {
                pts.push({ x: nxt.right, y: cur.bottom });
            } else if (nxt.right > cur.right) {
                pts.push(
                    { x: cur.right, y: nxt.top },
                    { x: nxt.right, y: nxt.top }
                );
            } else {
                pts.push({ x: cur.right, y: nxt.top });
            }
        }
    }

    for (let i = n - 1; i >= 0; i--) {
        pts.push({ x: rows[i].left, y: rows[i].bottom });
        if (i > 0) {
            const [cur, prv] = [rows[i], rows[i - 1]];
            if (prv.left > cur.left) pts.push({ x: cur.left, y: cur.top }, { x: prv.left, y: cur.top });
            else pts.push({ x: cur.left, y: prv.bottom });
        }
    }

    return pts;
}

function dedup(pts: Point[]): Point[] {
    const out: Point[] = [];
    for (const p of pts) {
        const prev = out[out.length - 1];
        if (!prev || Math.hypot(p.x - prev.x, p.y - prev.y) > 1) out.push(p);
    }
    if (out.length > 1) {
        const [first, last] = [out[0], out[out.length - 1]];
        if (Math.hypot(first.x - last.x, first.y - last.y) <= 1) out.pop();
    }
    return out;
}

function roundedPath(pts: Point[]): string {
    if (pts.length < 2) return '';
    const n = pts.length;

    const tangents = (prev: Point, curr: Point, next: Point) => {
        const dIn = Math.hypot(curr.x - prev.x, curr.y - prev.y);
        const dOut = Math.hypot(next.x - curr.x, next.y - curr.y);
        const r = Math.min(RADIUS, dIn / 2, dOut / 2);
        return {
            before: { x: curr.x - ((curr.x - prev.x) / dIn) * r, y: curr.y - ((curr.y - prev.y) / dIn) * r },
            after: { x: curr.x + ((next.x - curr.x) / dOut) * r, y: curr.y + ((next.y - curr.y) / dOut) * r },
        };
    };

    let d = '';
    for (let i = 0; i < n; i++) {
        const { before, after } = tangents(pts[(i - 1 + n) % n], pts[i], pts[(i + 1) % n]);
        d += i === 0
            ? `M ${after.x} ${after.y} `
            : `L ${before.x} ${before.y} Q ${pts[i].x} ${pts[i].y}, ${after.x} ${after.y} `;
    }
    const { before, after } = tangents(pts[n - 1], pts[0], pts[1]);
    d += `L ${before.x} ${before.y} Q ${pts[0].x} ${pts[0].y}, ${after.x} ${after.y} Z`;
    return d;
}

function findContentChild(el: HTMLElement): HTMLElement {
    for (const child of el.children) {
        const { width, height } = child.getBoundingClientRect();
        if (width > MIN_CONTENT_WIDTH && height > MIN_CONTENT_HEIGHT) return child as HTMLElement;
    }
    return el;
}

const GroupBorderOverlay: React.FC<
    {
        /** Each inner array is one group of item positions to outline. */
        groups: number[][];
        /** One hex color per group, aligned by index. Caller owns opacity and tint. */
        colors: string[];
        /** Optional pre-rendered tooltip elements per group, aligned by index with groups/colors. */
        tooltips?: React.ReactNode[];
    }
> = (
    {
        groups,
        colors,
        tooltips,
    }
) => {
        const [polygons, setPolygons] = useState<Polygon[]>([]);
        const svgRef = useRef<SVGSVGElement>(null);
        const rafRef = useRef<number>(0);
        const lastRowRef = useRef<Map<number, { left: number; top: number }>>(new Map());
        const tooltipRefs = useRef<(HTMLDivElement | null)[]>([]);
        const pathRefs = useRef<(SVGPathElement | null)[]>([]);
        const lastShownGroupRef = useRef<number | null>(null);

        useEffect(() => {
            const recompute = () => {
                const container = svgRef.current?.parentElement;
                if (!container) return;

                const result: Polygon[] = [];
                const nextLastRow = new Map<number, { left: number; top: number }>();

                groups.forEach((positions, i) => {
                    if (!positions?.length) return;

                    const els = positions
                        .flatMap(pos => Array.from(container.querySelectorAll(`[data-item-index="${pos}"]`)))
                        .map(el => findContentChild(el as HTMLElement))
                        .filter((el): el is HTMLElement => el !== null);

                    if (!els.length) return;

                    const rows = buildRows(els, container);

                    const path = roundedPath(dedup(traceOutline(rows)));
                    if (!path) return;

                    const firstEl = els[0];
                    const firstRect = firstEl.getBoundingClientRect();
                    const containerRect = container.getBoundingClientRect();
                    nextLastRow.set(i, {
                        top: firstRect.top - containerRect.top + container.scrollTop,
                        left: firstRect.left - containerRect.left + container.scrollLeft + firstRect.width / 2,
                    });

                    result.push({
                        path,
                        color: colors[i] ?? '#000000',
                        groupIndex: i,
                    });
                });

                lastRowRef.current = nextLastRow;
                setPolygons(result);
            };

            const schedule = () => {
                cancelAnimationFrame(rafRef.current);
                rafRef.current = requestAnimationFrame(recompute);
            };

            recompute();
            window.addEventListener('resize', schedule);

            const container = svgRef.current?.parentElement;
            const ro = new ResizeObserver(schedule);
            const mo = new MutationObserver(schedule);

            if (container) {
                ro.observe(container);
                mo.observe(container, { childList: true, subtree: true, attributes: false });
            }

            return () => {
                cancelAnimationFrame(rafRef.current);
                window.removeEventListener('resize', schedule);
                ro.disconnect();
                mo.disconnect();
            };
        }, [groups, colors]);

        useEffect(() => {
            const container = svgRef.current?.parentElement;
            if (!container || !tooltips) return;

            const showTooltips = (groupIdx: number) => {
                tooltipRefs.current.forEach((el, i) => {
                    if (el) el.style.display = i === groupIdx ? '' : 'none';
                });
            };

            const hideAllTooltips = () => {
                tooltipRefs.current.forEach(el => {
                    if (el) el.style.display = 'none';
                });
            };

            const onEnter = (e: MouseEvent) => {
                const svg = svgRef.current;
                if (!svg) return;

                const ctm = svg.getScreenCTM();
                if (!ctm) {
                    hideAllTooltips();
                    return;
                }

                const pt = svg.createSVGPoint();
                pt.x = e.clientX;
                pt.y = e.clientY;
                const svgPt = pt.matrixTransform(ctm.inverse());

                let found: number | null = null;
                for (let i = 0; i < pathRefs.current.length && i < polygons.length; i++) {
                    const path = pathRefs.current[i];
                    if (path && path.isPointInFill(svgPt)) {
                        found = polygons[i].groupIndex;
                        break;
                    }
                }

                if (found !== lastShownGroupRef.current) {
                    lastShownGroupRef.current = found;
                    if (found !== null) {
                        showTooltips(found);
                    } else {
                        hideAllTooltips();
                    }
                }
            };

            const onLeave = () => {
                lastShownGroupRef.current = null;
                hideAllTooltips();
            };

            container.addEventListener('mouseover', onEnter);
            container.addEventListener('mouseleave', onLeave);
            return () => {
                container.removeEventListener('mouseover', onEnter);
                container.removeEventListener('mouseleave', onLeave);
                lastShownGroupRef.current = null;
            };
        }, [tooltips, groups, colors, polygons]);

        return (
            <>
                <svg
                    ref={svgRef}
                    aria-hidden="true"
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        pointerEvents: 'none',
                        zIndex: 0,
                        overflow: 'visible'
                    }}
                >
                    {polygons.map((poly, i) => (
                        <path
                            key={i}
                            ref={el => { pathRefs.current[i] = el; }}
                            d={poly.path}
                            fill={`${poly.color}20`}
                            stroke={poly.color}
                            strokeWidth={2}
                            strokeLinejoin="round"
                            strokeDasharray="8 8"
                        />
                    ))}
                </svg>

                {tooltips && groups.map((_, i) => {
                    const row = lastRowRef.current.get(i);
                    const tooltip = tooltips[i];
                    if (!row || tooltip === undefined || tooltip === null) return null;
                    return (
                        <TooltipWrapper
                            key={i}
                            ref={el => { tooltipRefs.current[i] = el; }}
                            style={{
                                left: row.left,
                                top: row.top,
                                transform: 'translate(-50%, 0)',
                                display: 'none',
                            }}
                        >
                            {tooltip}
                        </TooltipWrapper>
                    );
                })}
            </>
        );
    };

export default GroupBorderOverlay;
