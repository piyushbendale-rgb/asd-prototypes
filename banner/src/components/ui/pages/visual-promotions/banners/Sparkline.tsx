import React from 'react';
import { SparklineSvg } from '@/components/ui/pages/visual-promotions/banners/styles/Performance.style';

const HEIGHT = 22;
// Room for the stroke at the top and bottom.
const PAD = 2;

// A small line of one metric per day, scaled to its own highest day. Decorative: the value and change beside it
// carry the meaning.
const Sparkline: React.FC<{ values: Array<number>; width?: number }> = ({ values, width = 56 }) => {
    const max = Math.max(...values, 0) || 1;
    const step = values.length > 1 ? width / (values.length - 1) : 0;
    const points = values
        .map((value, i) => `${(i * step).toFixed(1)},${(HEIGHT - PAD - (value / max) * (HEIGHT - PAD * 2)).toFixed(1)}`)
        .join(' ');
    return (
        <SparklineSvg width={width} height={HEIGHT} viewBox={`0 0 ${width} ${HEIGHT}`} aria-hidden>
            <polyline points={points} />
        </SparklineSvg>
    );
};

export default Sparkline;
