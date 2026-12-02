import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import { GroupTone, groupTones } from '@/components/ui/pages/personalization-settings/rules-home/group-tones';

// PROTOTYPE: new — the Similarity Settings cards (reference: similarity-settings-shopper.html). Each setting
// is a card: explanation and control on the left, a live preview on the right, tinted in the "Fine-tune
// similar products" blue from the rules table so the two pages read as one.

export const tone: GroupTone = groupTones.groupFineTune;
const line = 'rgba(40, 62, 87, 0.12)';

export const Cards = styled(Box)({
    gap: '20px',
    width: '100%',
    // Breathing room under the page header (header's own 16px + this = 32px).
    marginTop: '16px',
    display: 'flex',
    flexDirection: 'column',
});

export const Card = styled('section')({
    overflow: 'hidden',
    borderRadius: '12px',
    border: `1px solid ${line}`,
    backgroundColor: theme.palette.common.white,
    boxShadow: '0 1px 2px rgba(40, 62, 87, 0.04)',
});

export const Split = styled(Box)({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 5fr) minmax(0, 7fr)',
    [theme.breakpoints.down('laptop')]: {
        gridTemplateColumns: 'minmax(0, 1fr)',
    },
});

export const Explain = styled(Box)({
    gap: '12px',
    display: 'flex',
    padding: '24px',
    flexDirection: 'column',
    '& h2': { margin: 0, fontSize: '18px', fontWeight: 600, lineHeight: 1.4, color: theme.palette.primary.main },
    '& p': { margin: 0, maxWidth: '52ch', fontSize: '14px', lineHeight: 1.5, color: theme.palette.athos.custom02 },
});

export const Kicker = styled('span')({
    gap: '8px',
    fontSize: '12px',
    fontWeight: 600,
    display: 'inline-flex',
    alignItems: 'center',
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
    color: tone.deep,
    '& > span': {
        width: '28px',
        height: '28px',
        display: 'grid',
        borderRadius: '8px',
        placeItems: 'center',
        backgroundColor: tone.soft,
    },
    '& svg': { fontSize: '16px' },
});

export const Hint = styled('p')({
    fontSize: '12px !important',
});

export const ControlBox = styled(Box)({
    gap: '12px',
    display: 'flex',
    marginTop: 'auto',
    padding: '12px 14px',
    alignItems: 'center',
    borderRadius: '8px',
    border: `1px solid ${line}`,
    backgroundColor: theme.palette.greyColor.custom01,
    '& > b': { flex: 1, fontWeight: 600, fontSize: '14px', color: theme.palette.primary.main },
    '& > span': { fontSize: '13px', color: theme.palette.athos.custom02 },
});

export const Demo = styled(Box)({
    gap: '14px',
    display: 'flex',
    minWidth: 0,
    padding: '20px 24px',
    flexDirection: 'column',
    backgroundColor: tone.tint,
    borderLeft: `1px solid ${tone.soft}`,
    [theme.breakpoints.down('laptop')]: {
        borderLeft: 0,
        borderTop: `1px solid ${tone.soft}`,
    },
});

export const TableSection = styled(Box)({
    gap: '12px',
    display: 'flex',
    padding: '20px 24px 8px',
    flexDirection: 'column',
    borderTop: `1px solid ${line}`,
});

export const TableBar = styled(Box)({
    gap: '12px',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    '& .MuiButton-root': { height: '36px' },
});

export const Summary = styled('span')({
    flex: 1,
    fontSize: '13px',
    color: theme.palette.athos.custom02,
    '& b': { color: theme.palette.primary.main, fontVariantNumeric: 'tabular-nums' },
});

export const BulkActions = styled(Box)({
    gap: '8px',
    display: 'flex',
});

// Header matches the console's data tables (14px, 500, athos.custom02, athos.custom08 rule).
export const CategoryGrid = styled('div')({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) 140px 110px 90px',
});

export const Th = styled('div', {
    shouldForwardProp: (prop) => prop !== 'alignEnd',
})<{ alignEnd?: boolean }>(({ alignEnd }) => ({
    display: 'flex',
    minHeight: '40px',
    padding: '0 12px',
    fontSize: '14px',
    fontWeight: 500,
    alignItems: 'center',
    color: theme.palette.athos.custom02,
    justifyContent: alignEnd ? 'flex-end' : 'flex-start',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
}));

export const CategoryRow = styled('div', {
    shouldForwardProp: (prop) => prop !== 'ignored',
})<{ ignored?: boolean }>(({ ignored }) => ({
    display: 'contents',
    '& > div': {
        minWidth: 0,
        display: 'flex',
        padding: '10px 12px',
        alignItems: 'center',
        borderBottom: `1px solid ${line}`,
        transition: 'background-color 150ms ease-out',
        backgroundColor: ignored ? theme.palette.greyColor.light5 : 'transparent',
    },
}));

export const Td = styled('div', {
    shouldForwardProp: (prop) => prop !== 'alignEnd' && prop !== 'secondary',
})<{ alignEnd?: boolean; secondary?: boolean }>(({ alignEnd, secondary }) => ({
    fontSize: secondary ? '13px' : '14px',
    fontVariantNumeric: 'tabular-nums',
    justifyContent: alignEnd ? 'flex-end' : 'flex-start',
    color: secondary ? theme.palette.athos.custom02 : theme.palette.primary.main,
}));

export const CategoryName = styled('span', {
    shouldForwardProp: (prop) => prop !== 'ignored',
})<{ ignored?: boolean }>(({ ignored }) => ({
    gap: '8px',
    minWidth: 0,
    display: 'flex',
    alignItems: 'center',
    '& > span': { overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' },
    '& > .parent': { flexShrink: 1, color: theme.palette.athos.custom01 },
    '& > .leaf': {
        flexShrink: 2,
        ...(ignored && {
            color: theme.palette.athos.custom01,
            textDecoration: 'line-through',
        }),
    },
}));

export const IgnoredTag = styled('span')({
    flex: 'none',
    height: '22px',
    padding: '0 8px',
    fontSize: '12px',
    fontWeight: 500,
    display: 'inline-flex',
    alignItems: 'center',
    borderRadius: '999px',
    color: theme.palette.athos.custom02,
    backgroundColor: theme.palette.athos.custom09,
});

export const NoCategories = styled(Box)({
    gap: '4px',
    display: 'flex',
    padding: '40px 16px',
    textAlign: 'center',
    gridColumn: '1 / -1',
    flexDirection: 'column',
    color: theme.palette.athos.custom02,
    '& p': { margin: 0 },
    '& p:first-of-type': { fontWeight: 600, color: theme.palette.primary.main },
});
