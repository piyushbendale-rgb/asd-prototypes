import React from 'react';
import { SparklineSvg } from '@/components/ui/pages/visual-promotions/banners/styles/Performance.style';

// Room for the stroke at the top and bottom.
const PAD = 2;
// Drawing width when the line stretches to its box (fluid): the viewBox is scaled, the stroke isn't.
const FLUID_WIDTH = 300;

// A small line of one metric per day, scaled to its own highest day, with the area under it lightly filled.
// Decorative: the numbers beside it carry the meaning. `fluid` stretches it to the width of its box (summary tiles).
const Sparkline: React.FC<{ values: Array<number>; width?: number; height?: number; fluid?: boolean }> = (
    { values, width = 88, height = 28, fluid = false }
) => {
    const drawWidth = fluid ? FLUID_WIDTH : width;
    const max = Math.max(...values, 0) || 1;
    const step = values.length > 1 ? drawWidth / (values.length - 1) : 0;
    const y = (value: number) => (height - PAD - (value / max) * (height - PAD * 2)).toFixed(1);
    const line = values.map((value, i) => `${(i * step).toFixed(1)},${y(value)}`).join(' ');
    const area = `0,${height} ${line} ${drawWidth},${height}`;
    return (
        <SparklineSvg
            width={fluid ? '100%' : drawWidth}
            height={height}
            viewBox={`0 0 ${drawWidth} ${height}`}
            preserveAspectRatio='none'
            aria-hidden
        >
            <polygon points={area} />
            <polyline points={line} />
        </SparklineSvg>
    );
};

export default Sparkline;
