import theme from '@/components/theme';
import { keyframes, styled } from '@mui/material';
import { GroupTone } from '@/components/ui/pages/personalization-settings/rules-home/group-tones';

// PROTOTYPE: new — the small "what happens" scenes in the illustrated rules table. Each tile is a
// recommendation slot; the coloured ones show what the rule does to it. Motion plays once on load
// and is switched off for prefers-reduced-motion.

const TILE_W = 22;
const TILE_GAP = 4;
const line = 'rgba(40, 62, 87, 0.2)';
const ease = 'cubic-bezier(0.23, 1, 0.32, 1)';

// The bar at the bottom of each tile reads as a product card's title line.
const afterBar = {
    content: '""',
    left: '4px',
    right: '4px',
    bottom: '4px',
    height: '3px',
    borderRadius: '2px',
    position: 'absolute' as const,
};

const tileOut = keyframes({
    from: { opacity: 1, transform: 'none', borderColor: line, background: theme.palette.common.white, color: theme.palette.athos.custom02 },
    to: { opacity: 0.85, transform: 'scale(0.88)' },
});
const tileUp = keyframes({
    from: { transform: `translateX(${(TILE_W + TILE_GAP) * 3}px)` },
    to: { transform: 'none' },
});
const tilePop = keyframes({
    from: { opacity: 0, transform: 'scale(0.6)' },
    to: { opacity: 1, transform: 'none' },
});

export const Diagram = styled('span')({
    gap: `${TILE_GAP}px`,
    display: 'inline-flex',
    alignItems: 'center',
    userSelect: 'none',
    pointerEvents: 'none',
    '@media (prefers-reduced-motion: reduce)': {
        '& *, & *::before, & *::after': { animation: 'none !important' },
    },
});

export type TileKind = 'plain' | 'anchor' | 'removed' | 'boosted' | 'pinned' | 'kept' | 'ghost';

export const Tile = styled('span', {
    shouldForwardProp: (prop) => prop !== 'kind' && prop !== 'tone' && prop !== 'delay',
})<{ kind: TileKind; tone: GroupTone; delay?: number }>(({ kind, tone, delay = 0 }) => ({
    flex: 'none',
    width: `${TILE_W}px`,
    height: '28px',
    display: 'grid',
    fontSize: '10px',
    fontWeight: 600,
    borderRadius: '5px',
    placeItems: 'center',
    position: 'relative',
    color: theme.palette.athos.custom02,
    border: `1px solid ${line}`,
    backgroundColor: theme.palette.common.white,
    '&::after': { ...afterBar, backgroundColor: 'rgba(40, 62, 87, 0.12)' },
    '& > b, & > svg': { marginBottom: '5px' },
    '& > b': { fontWeight: 600 },
    '& > svg': { width: '11px', height: '11px', fontSize: '11px' },
    ...(kind === 'anchor' && {
        color: theme.palette.common.white,
        borderColor: theme.palette.primary.main,
        backgroundColor: theme.palette.primary.main,
        '&::after': { ...afterBar, backgroundColor: 'rgba(255, 255, 255, 0.35)' },
    }),
    ...(kind === 'removed' && {
        color: tone.solid,
        borderStyle: 'dashed',
        borderColor: tone.solid,
        backgroundColor: tone.soft,
        animation: `${tileOut} 520ms ${ease} 350ms both`,
    }),
    ...(kind === 'boosted' && {
        zIndex: 1,
        color: theme.palette.common.white,
        borderColor: tone.solid,
        backgroundColor: tone.solid,
        animation: `${tileUp} 700ms ${ease} 350ms both`,
        '&::after': { ...afterBar, backgroundColor: 'rgba(255, 255, 255, 0.4)' },
    }),
    ...(kind === 'pinned' && {
        color: tone.deep,
        borderColor: tone.mid,
        backgroundColor: tone.soft,
        animation: `${tilePop} 420ms ${ease} ${delay}ms both`,
    }),
    ...(kind === 'kept' && {
        color: tone.deep,
        borderColor: tone.mid,
        backgroundColor: tone.soft,
    }),
    ...(kind === 'ghost' && {
        borderStyle: 'dashed',
        backgroundColor: 'transparent',
        '&::after': { display: 'none' },
    }),
}));

export const Separator = styled('span')({
    width: '1px',
    height: '22px',
    margin: '0 2px',
    backgroundColor: line,
});

export const Plus = styled('span', {
    shouldForwardProp: (prop) => prop !== 'tone',
})<{ tone: GroupTone }>(({ tone }) => ({
    fontSize: '13px',
    fontWeight: 600,
    color: tone.solid,
}));

export const Arrow = styled('span')({
    fontSize: '13px',
    color: theme.palette.athos.custom01,
});

export const Stack = styled('span')({
    gap: '4px',
    display: 'flex',
    flexDirection: 'column',
});

export type PillKind = 'plain' | 'allowed' | 'blocked';

export const Pill = styled('span', {
    shouldForwardProp: (prop) => prop !== 'kind' && prop !== 'tone',
})<{ kind: PillKind; tone: GroupTone }>(({ kind, tone }) => ({
    gap: '4px',
    height: '24px',
    padding: '0 8px',
    fontSize: '11px',
    fontWeight: 500,
    display: 'inline-flex',
    whiteSpace: 'nowrap',
    alignItems: 'center',
    borderRadius: '999px',
    border: `1px solid ${line}`,
    color: theme.palette.athos.custom02,
    backgroundColor: theme.palette.common.white,
    '& > svg': { width: '10px', height: '10px', fontSize: '10px' },
    ...(kind === 'allowed' && {
        color: tone.deep,
        borderColor: tone.mid,
        backgroundColor: tone.soft,
        animation: `${tilePop} 420ms ${ease} 380ms both`,
    }),
    ...(kind === 'blocked' && {
        borderStyle: 'dashed',
        borderColor: tone.mid,
        textDecoration: 'line-through',
        animation: `${tileOut} 520ms ${ease} 520ms both`,
    }),
}));
