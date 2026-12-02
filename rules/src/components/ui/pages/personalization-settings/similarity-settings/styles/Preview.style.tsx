import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import { groupTones } from '@/components/ui/pages/personalization-settings/rules-home/group-tones';
import { tone } from '@/components/ui/pages/personalization-settings/similarity-settings/styles/Cards.style';

// PROTOTYPE: new — the product strips inside the Similarity Settings previews. Product tiles use the same
// language as the rules table diagrams. Amber = ranked higher by upsell, red = a bad (promotional) match.

const up = groupTones.groupRankHigher;
const warn = groupTones.groupHideProducts;
const line = 'rgba(40, 62, 87, 0.12)';
const lineStrong = 'rgba(40, 62, 87, 0.2)';

export const PreviewHeading = styled(Box)({
    gap: '10px',
    display: 'flex',
    fontSize: '13px',
    alignItems: 'center',
    color: theme.palette.athos.custom02,
    // Only the product name in the sentence; the dark viewed-product tile keeps its white letter.
    '& > span:last-of-type b': { fontWeight: 600, color: theme.palette.primary.main },
});

export const ProductTile = styled('span', {
    shouldForwardProp: (prop) => prop !== 'viewed' && prop !== 'small',
})<{ viewed?: boolean; small?: boolean }>(({ viewed, small }) => ({
    flex: 'none',
    display: 'grid',
    position: 'relative',
    placeItems: 'center',
    fontWeight: 600,
    width: small ? '28px' : '36px',
    height: small ? '34px' : '44px',
    fontSize: small ? '11px' : '12px',
    borderRadius: '7px',
    border: `1px solid ${viewed ? theme.palette.primary.main : lineStrong}`,
    color: viewed ? theme.palette.common.white : theme.palette.athos.custom02,
    backgroundColor: viewed ? theme.palette.primary.main : theme.palette.common.white,
    '& > b': { marginBottom: '6px', fontWeight: 600 },
    '&::after': {
        content: '""',
        left: '6px',
        right: '6px',
        bottom: '6px',
        height: '3px',
        borderRadius: '2px',
        position: 'absolute',
        backgroundColor: viewed ? 'rgba(255, 255, 255, 0.35)' : 'rgba(40, 62, 87, 0.12)',
    },
}));

export const Strip = styled('div')({
    gap: '10px',
    display: 'grid',
    gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
});

const cardBase = {
    minWidth: 0,
    display: 'flex',
    borderRadius: '10px',
    flexDirection: 'column' as const,
    border: `1px solid ${line}`,
    backgroundColor: theme.palette.common.white,
};

export const RankCard = styled('div', {
    shouldForwardProp: (prop) => prop !== 'boosted',
})<{ boosted?: boolean }>(({ boosted }) => ({
    ...cardBase,
    gap: '6px',
    padding: '10px',
    minHeight: '150px',
    position: 'relative',
    ...(boosted && { borderColor: up.soft, boxShadow: `0 0 0 2px ${up.soft}` }),
}));

export const Rank = styled('span')({
    top: '8px',
    right: '10px',
    fontSize: '11px',
    fontWeight: 600,
    position: 'absolute',
    fontVariantNumeric: 'tabular-nums',
    color: theme.palette.athos.custom01,
});

export const ProductName = styled('span')({
    fontSize: '12px',
    fontWeight: 500,
    lineHeight: 1.3,
    overflow: 'hidden',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    color: theme.palette.primary.main,
});

export const Price = styled('span')({
    fontSize: '13px',
    fontWeight: 600,
    fontVariantNumeric: 'tabular-nums',
    color: theme.palette.primary.main,
});

export const Tag = styled('span', {
    shouldForwardProp: (prop) => prop !== 'kind',
})<{ kind: 'up' | 'muted' }>(({ kind }) => ({
    gap: '3px',
    height: '20px',
    padding: '0 6px',
    fontSize: '11px',
    fontWeight: 500,
    marginTop: 'auto',
    whiteSpace: 'nowrap',
    alignSelf: 'flex-start',
    display: 'inline-flex',
    alignItems: 'center',
    borderRadius: '999px',
    '& svg': { fontSize: '12px' },
    ...(kind === 'up'
        ? { color: up.deep, backgroundColor: up.tint, border: `1px solid ${up.soft}` }
        : { color: theme.palette.athos.custom02, backgroundColor: theme.palette.athos.custom09 }),
}));

export const ShopperCard = styled('div', {
    shouldForwardProp: (prop) => prop !== 'bad',
})<{ bad?: boolean }>(({ bad }) => ({
    ...cardBase,
    overflow: 'hidden',
    minHeight: '196px',
    ...(bad && { borderColor: warn.mid, boxShadow: `0 0 0 2px ${warn.soft}` }),
}));

export const Why = styled('span')({
    gap: '5px',
    display: 'flex',
    fontSize: '11px',
    lineHeight: 1.3,
    padding: '7px 8px',
    alignItems: 'flex-start',
    color: warn.deep,
    backgroundColor: warn.tint,
    borderBottom: `1px solid ${warn.soft}`,
    '& b': { fontWeight: 600 },
    '& svg': { flex: 'none', fontSize: '13px' },
});

export const ShopperBody = styled('span')({
    flex: 1,
    gap: '6px',
    display: 'flex',
    padding: '10px',
    flexDirection: 'column',
    '& .MuiButton-root': {
        marginTop: 'auto',
        minHeight: '30px',
        padding: '4px 6px',
        fontSize: '12px',
        lineHeight: 1.2,
        whiteSpace: 'normal',
        // The console theme paints outlined buttons blue; this one removes a bad match, so it is red.
        color: warn.deep,
        borderColor: warn.mid,
        '&:hover': { borderColor: warn.solid, backgroundColor: warn.tint },
    },
});

export const GoodMatch = styled('span')({
    gap: '4px',
    fontSize: '11px',
    fontWeight: 500,
    marginTop: 'auto',
    display: 'inline-flex',
    alignItems: 'center',
    color: tone.deep,
    '& svg': { fontSize: '13px' },
});

export const ShopperFooter = styled(Box)({
    gap: '8px 14px',
    display: 'flex',
    flexWrap: 'wrap',
    minHeight: '32px',
    alignItems: 'center',
});

export const Tally = styled('span', {
    shouldForwardProp: (prop) => prop !== 'bad',
})<{ bad?: boolean }>(({ bad }) => ({
    gap: '6px',
    fontSize: '13px',
    fontWeight: 600,
    display: 'inline-flex',
    alignItems: 'center',
    color: bad ? warn.deep : tone.deep,
    '& svg': { fontSize: '16px' },
}));

export const UndoList = styled('span')({
    gap: '6px',
    display: 'inline-flex',
    flexWrap: 'wrap',
    fontSize: '13px',
    alignItems: 'center',
    color: theme.palette.athos.custom02,
});

export const UndoChip = styled('button')({
    gap: '4px',
    height: '24px',
    padding: '0 8px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: 500,
    borderRadius: '6px',
    display: 'inline-flex',
    alignItems: 'center',
    background: 'transparent',
    border: `1px dashed ${lineStrong}`,
    color: theme.palette.athos.custom02,
    '& > span': { textDecoration: 'line-through' },
    '& svg': { fontSize: '12px' },
    '@media (hover: hover) and (pointer: fine)': {
        '&:hover': { backgroundColor: theme.palette.common.white, color: theme.palette.primary.main },
    },
    '&:focus-visible': { outline: `2px solid ${theme.palette.athos.custom03}`, outlineOffset: '2px' },
});
