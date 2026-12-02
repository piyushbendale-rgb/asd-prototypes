import { createPortal } from 'react-dom';
import Box from '@/components/ui/common/elements/layout/Box';
import { useEffect, useRef, useState, useCallback } from 'react';

const SELECT_BOX_Z_INDEX = 50;
const SELECT_BOX_BORDER_WIDTH = 2;
const SELECT_BOX_FILL_OPACITY = 0.1;

const DragSelectBox: React.FC<
    {
        isEnabled: boolean;
        slotColor: string;
        children: React.ReactNode;
    }
> = (
    {
        isEnabled,
        slotColor,
        children
    }
) => {
        const containerRef = useRef<HTMLDivElement>(null);
        const startPointRef = useRef<{ x: number; y: number } | null>(null);
        const lastMousePosRef = useRef<{ clientX: number; clientY: number } | null>(null);
        const visualBoxRef = useRef<HTMLDivElement>(null);
        const [isDrawing, setIsDrawing] = useState(false);

        const updateBoxSize = useCallback((clientX: number, clientY: number) => {
            if (!startPointRef.current || !visualBoxRef.current) return;

            const overlay = document.querySelector<HTMLElement>('[data-drag-overlay]');
            if (!overlay) return;

            const rect = overlay.getBoundingClientRect();

            const mx = clientX - rect.left;
            const my = clientY - rect.top;
            const { x, y } = startPointRef.current;

            const finalX = Math.min(x, mx);
            const finalY = Math.min(y, my);
            const width = Math.abs(mx - x);
            const height = Math.abs(my - y);

            visualBoxRef.current.style.transform = `translate(${finalX}px, ${finalY}px)`;
            visualBoxRef.current.style.width = `${width}px`;
            visualBoxRef.current.style.height = `${height}px`;
        }, []);

        useEffect(() => {
            if (!isEnabled) {
                startPointRef.current = null;
                lastMousePosRef.current = null;
                setIsDrawing(false);
                return;
            }

            const handleScroll = () => {
                if (lastMousePosRef.current && startPointRef.current) {
                    updateBoxSize(lastMousePosRef.current.clientX, lastMousePosRef.current.clientY);
                }
            };

            const scrollContainer = containerRef.current?.querySelector<HTMLElement>('[data-virtual-scroll]');
            const target = scrollContainer || window;
            target.addEventListener('scroll', handleScroll, { capture: true, passive: true });
            return () => target.removeEventListener('scroll', handleScroll, { capture: true });
        }, [isEnabled, updateBoxSize]);

        const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
            if (!isDrawing) return;
            lastMousePosRef.current = { clientX: e.clientX, clientY: e.clientY };
            updateBoxSize(e.clientX, e.clientY);
        };

        const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
            if (!containerRef.current) return;
            if (!(e.target as HTMLElement).closest('[data-item-index]')) return;

            const overlay = document.querySelector<HTMLElement>('[data-drag-overlay]');
            if (!overlay) return;

            const rect = overlay.getBoundingClientRect();

            if (!startPointRef.current) {
                startPointRef.current = {
                    x: e.clientX - rect.left,
                    y: e.clientY - rect.top
                };
                lastMousePosRef.current = { clientX: e.clientX, clientY: e.clientY };
                setIsDrawing(true);
                updateBoxSize(e.clientX, e.clientY);
                return;
            }

            startPointRef.current = null;
            lastMousePosRef.current = null;
            setIsDrawing(false);
        };

        // Portal the visual box into the virtual scroll content ([data-drag-overlay]).
        // This keeps the box in the same coordinate space as the products, so
        // scroll-driven repositioning happens natively — no manual scroll delta math needed.
        // Coordinates are calculated relative to the overlay via getBoundingClientRect(),
        // which already accounts for scroll offset automatically.
        const overlay = document.querySelector<HTMLElement>('[data-drag-overlay]');

        return (
            <Box
                ref={containerRef}
                style={{ position: 'relative', display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}
                onMouseMove={isEnabled ? handleMouseMove : undefined}
                onClick={isEnabled ? handleClick : undefined}
            >
                {children}
                {overlay && createPortal(
                    <div
                        ref={visualBoxRef}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            border: `${SELECT_BOX_BORDER_WIDTH}px dashed ${slotColor}`,
                            pointerEvents: 'none',
                            willChange: 'transform, width, height',
                            width: '0px',
                            height: '0px',
                            boxSizing: 'border-box',
                            zIndex: SELECT_BOX_Z_INDEX,
                            visibility: isDrawing ? 'visible' : 'hidden',
                        }}
                    >
                        <div
                            style={{
                                width: '100%',
                                height: '100%',
                                backgroundColor: slotColor,
                                opacity: SELECT_BOX_FILL_OPACITY
                            }}
                        />
                    </div>,
                    overlay
                )}
            </Box>
        );
    };

export default DragSelectBox;
