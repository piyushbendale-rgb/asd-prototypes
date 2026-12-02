import theme from '@/components/theme';
import { styled } from '@mui/material';
import MuiLink from '@mui/material/Link';
import Box from '@/components/ui/common/elements/layout/Box';
import { GroupTone } from '@/components/ui/pages/personalization-settings/rules-home/group-tones';

// PROTOTYPE: new — the illustrated rules table (reference: rules-settings-illustrated.html).
// Columns: What happens · Rule type · Shown in · Rules · actions. Each group gets its own tone.

const line = 'rgba(40, 62, 87, 0.12)';
const toneProp = { shouldForwardProp: (prop: PropertyKey) => prop !== 'tone' };

const columns = {
    display: 'grid',
    alignItems: 'center',
    // Shown in fits two chips side by side (Similar + Cross-sell), so no row's chips stack.
    gridTemplateColumns: '216px minmax(0, 1fr) 224px 84px 212px',
    // 17px side padding, as the console's table cells (theme/elements/table.ts).
    '& > *': { padding: '0 17px', minWidth: 0 },
};

export const Table = styled('div')({
    width: '100%',
    overflow: 'hidden',
    borderRadius: '10px',
    border: `1px solid ${line}`,
    backgroundColor: theme.palette.common.white,
    boxShadow: '0 1px 2px rgba(40, 62, 87, 0.04)',
});

// Same header as the console's data tables: MuiTableCell (14px, athos.custom02, min 40px high), data-table's
// 500 weight for th, and MuiTableHead's athos.custom08 bottom border.
export const HeadRow = styled('div')({
    ...columns,
    minHeight: '40px',
    fontSize: '14px',
    fontWeight: 500,
    lineHeight: 1.5,
    color: theme.palette.athos.custom02,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
});

export const End = styled('div')({
    textAlign: 'right',
    justifySelf: 'end',
});

export const GroupBox = styled('div')({
    '& + &': { borderTop: `1px solid ${line}` },
});

export const GroupHeader = styled('div', toneProp)<{ tone: GroupTone }>(({ tone }) => ({
    gap: '12px',
    display: 'flex',
    alignItems: 'center',
    padding: '16px 17px 12px',
    background: `linear-gradient(to bottom, ${tone.tint}, ${theme.palette.common.white})`,
    '& h2': { margin: 0, fontSize: '14px', fontWeight: 600, lineHeight: 1.45, color: tone.deep },
    '& p': { margin: 0, fontSize: '13px', lineHeight: 1.45, color: theme.palette.athos.custom02 },
}));

export const GroupIconTile = styled('span', toneProp)<{ tone: GroupTone }>(({ tone }) => ({
    flex: 'none',
    width: '32px',
    height: '32px',
    display: 'grid',
    borderRadius: '8px',
    placeItems: 'center',
    color: tone.deep,
    backgroundColor: tone.soft,
    '& svg': { width: '18px', height: '18px', fontSize: '18px' },
    // The Figma keep / instant_mix SVGs are drawn in a fixed colour; recolour them to the group tone.
    '& svg path': { fill: 'currentColor' },
}));

// No row hover: only the rule name link reacts to the pointer.
export const Row = styled('div', toneProp)<{ tone: GroupTone }>({
    ...columns,
    padding: '20px 0',
    position: 'relative',
    '& + &': { borderTop: `1px solid ${line}` },
});

export const Picture = styled('div')({
    height: '100%',
    display: 'flex',
    alignItems: 'center',
});

export const Main = styled('div')({
    fontSize: '14px',
    lineHeight: 1.45,
    '& > p': { margin: '4px 0 10px', color: theme.palette.athos.custom02 },
});

export const RuleName = styled(MuiLink)({
    padding: 0,
    fontSize: '14px',
    fontWeight: 600,
    lineHeight: 1.45,
    textAlign: 'left',
    textUnderlineOffset: '3px',
    color: theme.palette.primary.main,
    '@media (hover: hover) and (pointer: fine)': {
        '&:hover': { color: theme.palette.athos.custom03 },
    },
}) as typeof MuiLink;

export const Uses = styled(Box)({
    gap: '6px',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
});

export const Muted = styled('span')({
    fontSize: '12px',
    color: theme.palette.athos.custom01,
});

export const UseTag = styled('span', toneProp)<{ tone: GroupTone }>(({ tone }) => ({
    fontSize: '12px',
    lineHeight: 1.45,
    padding: '2px 8px',
    borderRadius: '999px',
    color: tone.deep,
    backgroundColor: tone.tint,
    border: `1px solid ${tone.soft}`,
}));

export const Where = styled(Box)({
    gap: '6px',
    display: 'flex',
    flexWrap: 'nowrap',
    '& > span': {
        gap: '5px',
        height: '24px',
        padding: '0 8px',
        fontSize: '12px',
        fontWeight: 500,
        display: 'inline-flex',
        alignItems: 'center',
        whiteSpace: 'nowrap',
        borderRadius: '999px',
        color: theme.palette.athos.custom02,
        backgroundColor: theme.palette.athos.custom09,
    },
    '& svg': { width: '13px', height: '13px', fontSize: '13px' },
});

export const RuleCount = styled('span')({
    fontSize: '15px',
    fontWeight: 600,
    fontVariantNumeric: 'tabular-nums',
    color: theme.palette.primary.main,
});

export const NoRules = styled('span')({
    fontSize: '13px',
    fontWeight: 500,
    whiteSpace: 'nowrap',
    color: theme.palette.athos.custom02,
});

export const RowActions = styled(Box)({
    gap: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
});

export const RowActionLabel = styled('span')({
    gap: '4px',
    display: 'flex',
    fontSize: '14px',
    fontWeight: 500,
    lineHeight: 1.5,
    alignItems: 'center',
    '& svg': { width: '18px', height: '18px', fontSize: '18px' },
});

export const NoResults = styled(Box)({
    gap: '4px',
    display: 'flex',
    fontSize: '14px',
    lineHeight: 1.5,
    textAlign: 'center',
    padding: '48px 16px',
    borderRadius: '10px',
    flexDirection: 'column',
    border: `1px solid ${line}`,
    color: theme.palette.athos.custom02,
    '& > p': { margin: 0 },
    '& > p:first-of-type': { fontWeight: 600, color: theme.palette.primary.main },
});
