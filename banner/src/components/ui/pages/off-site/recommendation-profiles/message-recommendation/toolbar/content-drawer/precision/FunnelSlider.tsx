import theme from '@/components/theme';
import { useTranslation } from '@/store';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { SliderHandle } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/precision/styles/FunnelSlider.style';

/**
 * Funnel-shaped precision slider used in recommendation profile settings.
 *
 * How it works:
 * - Builds a trapezoid track with `clip-path`, wide on the left and narrow on the right.
 * - Converts pointer position to a raw value, then snaps that value to the closest configured mark.
 * - During drag, it uses directional midpoint thresholds so the thumb transitions naturally between marks.
 * - Renders an active progress shape, mark dots/labels, and a thumb whose size follows the funnel width.
 *
 * Disclaimer: this is a vibe-coded app component
 */

type FunnelSliderMark = {
    name: string;
    value: number;
};

type FunnelSliderProps = {
    min?: number;
    max?: number;
    initialValue?: number;
    width?: number;
    height?: number;
    widerEndWidth?: number;
    narrowerEndWidth?: number;
    marks: FunnelSliderMark[];
    onChange?: (_value: number) => void;
    onChangeCommitted?: () => void;
    sx?: Record<string, any>;
};

const getYOffset = (totalHeight: number, currentWidth: number) => (totalHeight - currentWidth) / 2;

const getFunnelClipPathLTR = (
    totalWidth: number,
    totalHeight: number,
    startWidth: number,
    endWidth: number,
    progressX?: number
) => {
    const points = [];
    const currentEndX = progressX !== undefined ? progressX : totalWidth;
    const progressRatioFromLeft = currentEndX / totalWidth;
    const interpolatedWidthAtCurrentX = startWidth + (endWidth - startWidth) * progressRatioFromLeft;
    points.push(`${0}px ${getYOffset(totalHeight, startWidth)}px`);
    points.push(`${currentEndX}px ${getYOffset(totalHeight, interpolatedWidthAtCurrentX)}px`);
    points.push(`${currentEndX}px ${totalHeight - getYOffset(totalHeight, interpolatedWidthAtCurrentX)}px`);
    points.push(`${0}px ${totalHeight - getYOffset(totalHeight, startWidth)}px`);

    return `polygon(${points.join(', ')})`;
};

const FunnelSlider: React.FC<FunnelSliderProps> = (
    {
        min = 0,
        max = 100,
        initialValue,
        width = 600,
        height = 40,
        widerEndWidth = 30,
        narrowerEndWidth = 10,
        marks,
        onChange,
        onChangeCommitted,
        sx,
    }
) => {
    const { translations } = useTranslation();

    const sortedAndFilteredMarks = useMemo(() => {
        if (!marks || marks.length === 0) {
            return [];
        }
        return marks
            .filter(mark => mark.value >= min && mark.value <= max)
            .sort((a, b) => a.value - b.value);
    }, [marks, min, max]);

    const [value, setValue] = useState(() => {
        const defaultVal = sortedAndFilteredMarks.length > 0 ? sortedAndFilteredMarks[0].value : min;
        return initialValue !== undefined && sortedAndFilteredMarks.some(m => m.value === initialValue)
            ? initialValue
            : defaultVal;
    });

    const [isDragging, setIsDragging] = useState(false);
    const sliderRef = useRef<HTMLDivElement>(null);

    // Ensure track widths are within bounds of total height
    const effectiveWiderEndWidth = Math.min(widerEndWidth, height);
    const effectiveNarrowerEndWidth = Math.min(narrowerEndWidth, height);

    const valueToX = useCallback((val: number) => {
        const clampedValue = Math.max(min, Math.min(max, val));
        return ((clampedValue - min) / (max - min)) * width;
    }, [min, max, width]);

    const getSnappedValue = useCallback((pointerX: number, currentValue: number, isInitialClick: boolean = false) => {
        if (sortedAndFilteredMarks.length === 0) {
            return currentValue;
        }

        const rawValue = (pointerX / width) * (max - min) + min;

        if (isInitialClick || !isDragging) {
            let closestMark = sortedAndFilteredMarks[0].value;
            let minDiff = Math.abs(rawValue - closestMark);

            for (let i = 1; i < sortedAndFilteredMarks.length; i++) {
                const markValue = sortedAndFilteredMarks[i].value;
                const diff = Math.abs(rawValue - markValue);
                if (diff < minDiff) {
                    minDiff = diff;
                    closestMark = markValue;
                }
            }
            return closestMark;
        }

        const currentMarkX = valueToX(currentValue);
        const direction = pointerX > currentMarkX ? 1 : (pointerX < currentMarkX ? -1 : 0);

        let targetMark = currentValue;

        if (direction === 1) {
            for (let i = 0; i < sortedAndFilteredMarks.length; i++) {
                const mark = sortedAndFilteredMarks[i];
                if (mark.value > currentValue) {
                    const prevMarkValue = sortedAndFilteredMarks[i - 1]?.value ?? min;
                    const prevMarkX = valueToX(prevMarkValue);
                    const markX = valueToX(mark.value);
                    const midpointX = (markX + prevMarkX) / 2;

                    if (pointerX >= midpointX) {
                        targetMark = mark.value;
                    } else {
                        break;
                    }
                }
            }
        } else if (direction === -1) {
            for (let i = sortedAndFilteredMarks.length - 1; i >= 0; i--) {
                const mark = sortedAndFilteredMarks[i];
                if (mark.value < currentValue) {
                    const nextMarkValue = sortedAndFilteredMarks[i + 1]?.value ?? max;
                    const nextMarkX = valueToX(nextMarkValue);
                    const markX = valueToX(mark.value);
                    const midpointX = (markX + nextMarkX) / 2;

                    if (pointerX <= midpointX) {
                        targetMark = mark.value;
                    } else {
                        break;
                    }
                }
            }
        }

        return targetMark;
    }, [min, max, width, sortedAndFilteredMarks, valueToX, isDragging]);

    const handlePointerDown = useCallback((e: React.PointerEvent) => {
        e.preventDefault();
        if (!sliderRef.current) return;
        setIsDragging(true);
        const sliderRect = sliderRef.current.getBoundingClientRect();
        const initialPointerX = e.clientX - sliderRect.left;

        const initialSnappedValue = getSnappedValue(initialPointerX, value, true);
        setValue(initialSnappedValue);
        onChange?.(initialSnappedValue);
        sliderRef.current.setPointerCapture(e.pointerId);
    }, [onChange, getSnappedValue, value]);

    const handlePointerMove = useCallback((e: PointerEvent) => {
        if (!isDragging || !sliderRef.current) return;
        const sliderRect = sliderRef.current.getBoundingClientRect();
        const currentPointerX = e.clientX - sliderRect.left;

        const potentialNewValue = getSnappedValue(currentPointerX, value);

        if (potentialNewValue !== value) {
            setValue(potentialNewValue);
            onChange?.(potentialNewValue);
        }
    }, [isDragging, onChange, getSnappedValue, value]);

    const handlePointerUp = useCallback((e: PointerEvent) => {
        if (isDragging && sliderRef.current) {
            const sliderRect = sliderRef.current.getBoundingClientRect();
            const finalPointerX = e.clientX - sliderRect.left;
            const finalSnappedValue = getSnappedValue(finalPointerX, value, true);
            if (finalSnappedValue !== value) {
                setValue(finalSnappedValue);
                onChange?.(finalSnappedValue);
            }
        }
        onChangeCommitted?.();
        setIsDragging(false);
        if (sliderRef.current?.hasPointerCapture(e.pointerId)) {
            sliderRef.current.releasePointerCapture(e.pointerId);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isDragging, onChange, getSnappedValue, value]);

    useEffect(() => {
        if (isDragging) {
            window.addEventListener('pointermove', handlePointerMove);
            window.addEventListener('pointerup', handlePointerUp);
        } else {
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('pointerup', handlePointerUp);
        }

        return () => {
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('pointerup', handlePointerUp);
        };
    }, [isDragging, handlePointerMove, handlePointerUp]);

    const currentX = valueToX(value);

    const fullTrackClipPath = getFunnelClipPathLTR(width, height, effectiveWiderEndWidth, effectiveNarrowerEndWidth);

    const progressTrackClipPath = getFunnelClipPathLTR(width, height, effectiveWiderEndWidth, effectiveNarrowerEndWidth, currentX);

    const progressRatioFromLeft = currentX / width;
    const currentInterpolatedTrackWidth = effectiveWiderEndWidth + (effectiveNarrowerEndWidth - effectiveWiderEndWidth) * progressRatioFromLeft;
    const handleTopOffset = getYOffset(height, currentInterpolatedTrackWidth);
    const handleSize = currentInterpolatedTrackWidth; // Handle size matches current track width for visual consistency

    return (
        <Box
            ref={sliderRef}
            sx={{
                position: 'relative',
                borderRadius: 2,
                width: `${width}px`,
                height: `${height}px`,
                cursor: isDragging ? 'grabbing' : 'grab',
                userSelect: 'none',
                touchAction: 'none',
                margin: '0 auto',
                ...sx,
            }}
            onPointerDown={handlePointerDown}
        >
            {/* Full Track (Rail) */}
            <Box
                sx={{
                    position: 'absolute',
                    inset: 0,
                    bgcolor: theme.palette.athos.custom07,
                    clipPath: fullTrackClipPath,
                }}
            />

            {/* Progress Track (Active) */}
            <Box
                sx={{
                    position: 'absolute',
                    inset: 0,
                    bgcolor: theme.palette.athos.custom03,
                    clipPath: progressTrackClipPath,
                }}
            />

            {/* Marks and Labels */}
            {sortedAndFilteredMarks.map((mark, index) => {
                const markX = valueToX(mark.value);
                const markProgressRatioFromLeft = markX / width;
                const markInterpolatedTrackWidth = effectiveWiderEndWidth + (effectiveNarrowerEndWidth - effectiveWiderEndWidth) * markProgressRatioFromLeft;
                const markYOffset = getYOffset(height, markInterpolatedTrackWidth);
                const markDotSize = 4;

                return (
                    <React.Fragment key={mark.value}>
                        {/* Mark Dot */}
                        <Box
                            sx={{
                                position: 'absolute',
                                bgcolor: value === mark.value ? theme.palette.athos.custom03 : theme.palette.athos.custom02,
                                borderRadius: '50%',
                                left: `${markX - markDotSize / 2}px`,
                                top: `${markYOffset + (markInterpolatedTrackWidth / 2) - (markDotSize / 2)}px`,
                                width: `${markDotSize}px`,
                                height: `${markDotSize}px`,
                                pointerEvents: 'none',
                                zIndex: 1,
                                display: index === 0 || index === sortedAndFilteredMarks.length - 1 ? 'none' : 'block',
                            }}
                        />
                        {/* Mark Label */}
                        <Typography
                            variant="caption"
                            sx={{
                                position: 'absolute',
                                left: `${markX}px`,
                                top: `${height + 5}px`,
                                transform: 'translateX(-50%)',
                                color: theme.palette.athos.custom02,
                                fontWeight: value === mark.value ? 'bold' : 'normal',
                                pointerEvents: 'none',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {translations.marketingAutomation!['formPrecisionTabSliderLabel__' + mark.name]}
                        </Typography>
                    </React.Fragment>
                );
            })}

            {/* Handle (Thumb) */}
            <SliderHandle
                sx={{
                    left: `${currentX - (handleSize / 2)}px`,
                    top: `${handleTopOffset - 6}px`,
                    width: `${handleSize + 10}px`,
                    height: `${handleSize + 10}px`,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <rect width="32" height="32" rx="16" fill={theme.palette.athos.custom03} />
                    <g filter="url(#filter0_ddd_3107_25435)">
                        <circle cx="16" cy="16" r="10" fill={theme.palette.athos.custom03} />
                    </g>
                    <defs>
                        <filter id="filter0_ddd_3107_25435" x="1" y="2" width="30" height="30" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                            <feFlood floodOpacity="0" result="BackgroundImageFix" />
                            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                            <feMorphology radius="2" operator="erode" in="SourceAlpha" result="effect1_dropShadow_3107_25435" />
                            <feOffset dy="3" />
                            <feGaussianBlur stdDeviation="0.5" />
                            <feComposite in2="hardAlpha" operator="out" />
                            <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0" />
                            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_3107_25435" />
                            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                            <feOffset dy="2" />
                            <feGaussianBlur stdDeviation="1" />
                            <feComposite in2="hardAlpha" operator="out" />
                            <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.14 0" />
                            <feBlend mode="normal" in2="effect1_dropShadow_3107_25435" result="effect2_dropShadow_3107_25435" />
                            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                            <feOffset dy="1" />
                            <feGaussianBlur stdDeviation="2.5" />
                            <feComposite in2="hardAlpha" operator="out" />
                            <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.12 0" />
                            <feBlend mode="normal" in2="effect2_dropShadow_3107_25435" result="effect3_dropShadow_3107_25435" />
                            <feBlend mode="normal" in="SourceGraphic" in2="effect3_dropShadow_3107_25435" result="shape" />
                        </filter>
                    </defs>
                </svg>
            </SliderHandle>
        </Box>
    );
};

export default FunnelSlider;
