import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { RESULTS_GRID_COLUMNS } from '@/models/Banner';
import type { TileState } from '@/components/ui/pages/visual-promotions/banners/banner-page/PositionDialog';

export const PositionIntro = styled(Typography)({
    fontSize: '14px',
    lineHeight: '22px',
    marginBottom: '16px',
    color: theme.palette.athos.custom02,
});

// The results grid in miniature: four product tiles to a row.
export const PositionGrid = styled(Box)({
    gap: '6px',
    display: 'grid',
    gridTemplateColumns: `repeat(${RESULTS_GRID_COLUMNS}, 64px)`,
    gridAutoRows: '44px',
    '& > span': {
        display: 'block',
    },
    '& > span > button': {
        width: '100%',
        height: '100%',
    },
});

const TILE: Record<TileState, { color: string; background: string; border: string }> = {
    // The tiles this banner covers: filled in the dark text colour, like a chosen tab.
    this: { color: theme.palette.common.white as string, background: theme.palette.primary.main as string, border: theme.palette.primary.main as string },
    taken: { color: theme.palette.athos.custom02 as string, background: theme.palette.blueGrey.light4 as string, border: theme.palette.blueGrey.light4 as string },
    nofit: { color: theme.palette.greyColor.light as string, background: theme.palette.greyColor.light4 as string, border: theme.palette.greyColor.light2 as string },
    free: { color: theme.palette.athos.main as string, background: theme.palette.common.white as string, border: theme.palette.blueGrey.light4 as string },
};

export const PositionTile = styled('button', {
    shouldForwardProp: (prop) => prop !== 'state',
})<{ state: TileState }>(({ state }) => ({
    margin: 0,
    padding: 0,
    font: 'inherit',
    fontSize: '13px',
    borderRadius: '4px',
    color: TILE[state].color,
    background: TILE[state].background,
    border: `1px ${state === 'nofit' ? 'dashed' : 'solid'} ${TILE[state].border}`,
    cursor: 'pointer',
    '&:disabled': {
        cursor: 'not-allowed',
    },
    '&:not(:disabled):hover': {
        background: state === 'this' ? TILE.this.background : theme.palette.athos.custom09,
    },
    '&:focus-visible': {
        outline: `2px solid ${theme.palette.athos.custom03}`,
        outlineOffset: '1px',
    },
}));

export const PositionLegend = styled(Box)({
    gap: '16px',
    display: 'flex',
    flexWrap: 'wrap',
    marginTop: '12px',
    fontSize: '12px',
    lineHeight: '18px',
    color: theme.palette.athos.custom02,
    '& > span': {
        gap: '6px',
        display: 'inline-flex',
        alignItems: 'center',
    },
});

// A small square in a tile's colours, for the legend.
export const LegendSwatch = styled('i', {
    shouldForwardProp: (prop) => prop !== 'state',
})<{ state: TileState }>(({ state }) => ({
    width: '14px',
    height: '14px',
    flex: '0 0 14px',
    display: 'inline-block',
    borderRadius: '3px',
    background: TILE[state].background,
    border: `1px ${state === 'nofit' ? 'dashed' : 'solid'} ${TILE[state].border}`,
}));
