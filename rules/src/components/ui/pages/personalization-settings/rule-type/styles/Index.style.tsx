import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import { GroupTone } from '@/components/ui/pages/personalization-settings/rules-home/group-tones';

// PROTOTYPE: new for the per-rule-type pages. Card, explain column and preview panel come from
// similarity-settings/styles/Cards.style; here they take the rule's group tone from the rules table.

const line = 'rgba(40, 62, 87, 0.12)';

export const toneSx = (tone: GroupTone) => ({
    kicker: { color: tone.deep, '& > span': { backgroundColor: tone.soft } },
    demo: {
        backgroundColor: tone.tint,
        borderLeft: `1px solid ${tone.soft}`,
        [theme.breakpoints.down('laptop')]: { borderLeft: 0, borderTop: `1px solid ${tone.soft}` },
    },
});

export const Facts = styled(Box)({
    gap: '10px',
    display: 'flex',
    marginTop: '4px',
    flexDirection: 'column',
});

export const Fact = styled(Box)({
    gap: '8px',
    display: 'grid',
    alignItems: 'start',
    gridTemplateColumns: '96px minmax(0, 1fr)',
    '& > b': { fontSize: '13px', lineHeight: '28px', fontWeight: 500, color: theme.palette.athos.custom02 },
    '& > span': { gap: '8px', display: 'flex', flexWrap: 'wrap' },
});

export const UseCase = styled('span', {
    shouldForwardProp: (prop) => prop !== 'tone',
})<{ tone: GroupTone }>(({ tone }) => ({
    padding: '3px 10px',
    fontSize: '13px',
    borderRadius: '999px',
    color: tone.deep,
    backgroundColor: tone.tint,
    border: `1px solid ${tone.soft}`,
}));

export const Place = styled('span')({
    gap: '6px',
    fontSize: '13px',
    padding: '3px 10px',
    borderRadius: '6px',
    display: 'inline-flex',
    alignItems: 'center',
    color: theme.palette.primary.main,
    border: `1px solid ${line}`,
    backgroundColor: theme.palette.common.white,
    '& svg': { fontSize: '16px', color: theme.palette.athos.custom02 },
});

export const DemoHead = styled(Box)({
    gap: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    '& p': { margin: 0, fontSize: '13px', color: theme.palette.athos.custom02 },
});

// The rules table's diagram, drawn larger.
export const Stage = styled(Box)({
    flex: 1,
    display: 'grid',
    minHeight: '180px',
    placeItems: 'center',
    borderRadius: '10px',
    border: `1px solid ${line}`,
    backgroundColor: theme.palette.common.white,
    '& > span': { transform: 'scale(2)', transformOrigin: 'center' },
});

// The console's own list for the rule type, inside a card.
export const RulesBody = styled(Box)({
    padding: '8px 24px 24px',
    '& > *': { marginTop: 0 },
});

export const NotFound = styled(Box)({
    gap: '8px',
    display: 'flex',
    padding: '48px 24px',
    textAlign: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    '& h2': { margin: 0, fontSize: '18px', fontWeight: 600, color: theme.palette.primary.main },
    '& p': { margin: 0, color: theme.palette.athos.custom02 },
});

/* ---------- Layout direction (2026-11-22): rules list on the left, "How it works" in a side column ---------- */

export const Layout = styled(Box)({
    gap: '16px',
    width: '100%',
    display: 'grid',
    marginTop: '16px',
    alignItems: 'start',
    gridTemplateColumns: 'minmax(0, 1fr) 340px',
    [theme.breakpoints.down('laptop')]: { gridTemplateColumns: 'minmax(0, 1fr)' },
});

export const Side = styled('aside')({
    gap: '16px',
    display: 'flex',
    minWidth: 0,
    flexDirection: 'column',
});

export const SideBody = styled(Box)({
    gap: '12px',
    display: 'flex',
    padding: '16px',
    flexDirection: 'column',
    '& > p': { margin: 0, fontSize: '13px', lineHeight: 1.5, color: theme.palette.athos.custom02 },
});

export const SideHead = styled(Box)({
    gap: '8px',
    display: 'flex',
    minHeight: '30px',
    alignItems: 'center',
    justifyContent: 'space-between',
    '& h2': { margin: 0, fontSize: '15px', fontWeight: 600, lineHeight: 1.4, color: theme.palette.primary.main },
});

// The rules table's diagram in a tinted panel, a size between the table's and the old full-width stage.
export const MiniStage = styled('div', {
    shouldForwardProp: (prop) => prop !== 'tone',
})<{ tone: GroupTone }>(({ tone }) => ({
    display: 'grid',
    minHeight: '112px',
    placeItems: 'center',
    borderRadius: '8px',
    backgroundColor: tone.tint,
    border: `1px solid ${tone.soft}`,
    '& > span': { transform: 'scale(1.5)', transformOrigin: 'center' },
}));

export const SideGroup = styled(Box)({
    gap: '6px',
    display: 'flex',
    flexDirection: 'column',
    '& > b': { fontSize: '13px', fontWeight: 500, color: theme.palette.primary.main },
    '& > span': { gap: '6px', display: 'flex', flexWrap: 'wrap' },
});

export const ExampleChip = styled('button', {
    shouldForwardProp: (prop) => prop !== 'tone',
})<{ tone: GroupTone }>(({ tone }) => ({
    gap: '4px',
    font: 'inherit',
    cursor: 'pointer',
    fontSize: '13px',
    padding: '3px 10px',
    borderRadius: '999px',
    display: 'inline-flex',
    alignItems: 'center',
    color: tone.deep,
    backgroundColor: tone.tint,
    border: `1px solid ${tone.soft}`,
    '& svg': { fontSize: '14px' },
    '@media (hover: hover) and (pointer: fine)': { '&:hover': { borderColor: tone.mid } },
    '&:focus-visible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: '2px' },
}));

// "Know more": the rule type's knowledge base article, in a new tab, closing the How it works card.
export const KnowMore = styled('a')({
    gap: '4px',
    fontSize: '13px',
    fontWeight: 500,
    paddingTop: '12px',
    alignSelf: 'flex-start',
    display: 'inline-flex',
    alignItems: 'center',
    textDecoration: 'none',
    color: theme.palette.athos.custom03,
    '& svg': { fontSize: '14px' },
    '@media (hover: hover) and (pointer: fine)': { '&:hover': { textDecoration: 'underline', textUnderlineOffset: '3px' } },
    '&:focus-visible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: '2px', borderRadius: '4px' },
});

// Keeps the console's list mounted (its create/edit dialogs render in portals) without showing it.
export const HiddenList = styled(Box)({ display: 'none' });

// The console's own list, without its title and New Rule button: the page header has both.
// Import, export and filter tools in the list's header stay where they are.
export const ListBody = styled(Box)({
    padding: '8px 16px 16px',
    '& > *': { marginTop: 0 },
    '& button.MuiButton-contained:has(svg[data-testid="AddIcon"])': { display: 'none' },
    '& div:has(> p.MuiTypography-root + button.MuiButton-contained:last-child):not(:has(> * + * + *))': { display: 'none' },
});
