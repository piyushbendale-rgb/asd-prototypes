import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import { GroupTone } from '@/components/ui/pages/personalization-settings/rules-home/group-tones';

// PROTOTYPE: new — the rule type page's own rules table (layout direction 2026-11-22). The table, sort buttons,
// search box and pager are the Recommendation Updates ones (recommendation-updates/styles/Index.style BarTable,
// SortButton, Pager; rules-home SearchBox); this file only adds what a rule row needs on top.

const toneProp = { shouldForwardProp: (prop: PropertyKey) => prop !== 'tone' };

// Same padding as the Recommendation Updates stats cards.
export const Body = styled(Box)({
    padding: '20px 24px',
});

export const Toolbar = styled(Box)({
    gap: '12px',
    display: 'flex',
    alignItems: 'center',
    marginBottom: '8px',
});

// Import / Export beside New rule, and Delete all at the end of the search row.
export const Tools = styled(Box)({
    gap: '8px',
    display: 'flex',
    marginLeft: 'auto',
    '& .MuiButton-root': { whiteSpace: 'nowrap' },
    '& .MuiButton-root.danger:not(.Mui-disabled)': {
        color: theme.palette.error.main,
        borderColor: theme.palette.error.main,
    },
    '& .MuiButton-startIcon svg': { fontSize: '18px' },
});

export const RuleText = styled(Box)({
    minWidth: 0,
    '& > div': { gap: '8px', display: 'flex', alignItems: 'center', minWidth: 0 },
});

// The rule's name opens its edit form, like the name cell of the console's rule lists.
export const RuleName = styled('button')({
    border: 0,
    padding: 0,
    minWidth: 0,
    font: 'inherit',
    color: 'inherit',
    cursor: 'pointer',
    textAlign: 'left',
    overflow: 'hidden',
    background: 'none',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
    '@media (hover: hover) and (pointer: fine)': { '&:hover': { textDecoration: 'underline', textUnderlineOffset: '3px' } },
    '&:focus-visible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: '2px', borderRadius: '4px' },
});

export const Detail = styled('span')({
    display: 'block',
    marginTop: '2px',
    fontSize: '12px',
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
    color: theme.palette.athos.custom02,
});

export const Tag = styled('span', toneProp)<{ tone: GroupTone }>(({ tone }) => ({
    flex: 'none',
    fontSize: '11px',
    fontWeight: 600,
    padding: '1px 8px',
    borderRadius: '999px',
    color: tone.deep,
    backgroundColor: tone.tint,
    border: `1px solid ${tone.soft}`,
}));

export const Actions = styled(Box)({
    gap: '4px',
    display: 'flex',
    justifyContent: 'flex-end',
    '& .MuiIconButton-root': { width: '32px', height: '32px', color: theme.palette.athos.custom02 },
    '& svg': { fontSize: '18px' },
});

export const Empty = styled(Box)({
    gap: '8px',
    display: 'flex',
    padding: '48px 16px',
    textAlign: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    '& h3': { margin: 0, fontSize: '15px', fontWeight: 600, color: theme.palette.primary.main },
    '& p': { margin: 0, fontSize: '13px', color: theme.palette.athos.custom02 },
});
