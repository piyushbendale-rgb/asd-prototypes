import theme from '@/components/theme';
import { keyframes, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import { tone } from '@/components/ui/pages/personalization-settings/similarity-settings/styles/Cards.style';

// PROTOTYPE: new for the Recommendation Updates page (reference: recommendation-updates-two-columns.html).
// Cards, kicker, explain column and preview panel come from similarity-settings/styles/Cards.style so it
// matches the Rules, Similarity and Generator pages. Status colours are kept for state, always with an icon
// and words: green done, amber needs attention, red failed, blue running.

const { palette } = theme;
const line = 'rgba(40, 62, 87, 0.12)';
const lineStrong = 'rgba(40, 62, 87, 0.2)';

export type StatusTone = 'ok' | 'warn' | 'bad' | 'run';
export const statusTones: Record<StatusTone, { tint: string; soft: string; deep: string }> = {
    ok: { tint: palette.green.light4, soft: palette.green.light2, deep: palette.green.dark4 },
    warn: { tint: palette.yellow.light5, soft: palette.amber.light4, deep: palette.deepOrange.dark4 },
    bad: { tint: palette.red.light5, soft: palette.red.light4, deep: palette.red.dark4 },
    run: { tint: tone.tint, soft: tone.soft, deep: tone.deep },
};

const spin = keyframes`to { transform: rotate(360deg); }`;
const reducedMotion = '@media (prefers-reduced-motion: reduce)';

// ---------- Shared ----------

export const Columns = styled(Box)({
    gap: '20px',
    display: 'grid',
    alignItems: 'start',
    gridTemplateColumns: 'minmax(0, 5fr) minmax(0, 7fr)',
    [theme.breakpoints.down('laptop')]: { gridTemplateColumns: 'minmax(0, 1fr)' },
});

export const Column = styled(Box)({
    gap: '20px',
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
});

export const StatusPill = styled('span', {
    shouldForwardProp: (prop) => prop !== 'status',
})<{ status: StatusTone }>(({ status }) => ({
    gap: '6px',
    height: '26px',
    padding: '0 10px',
    fontSize: '13px',
    fontWeight: 600,
    whiteSpace: 'nowrap',
    alignSelf: 'flex-start',
    display: 'inline-flex',
    alignItems: 'center',
    borderRadius: '999px',
    color: statusTones[status].deep,
    backgroundColor: statusTones[status].tint,
    border: `1px solid ${statusTones[status].soft}`,
    '& svg': { fontSize: '15px' },
    ...(status === 'run' && { '& svg': { fontSize: '15px', animation: `${spin} 1s linear infinite` } }),
    [reducedMotion]: { '& svg': { animation: 'none' } },
}));

export const Why = styled('p')({
    margin: 0,
    fontSize: '13px',
    lineHeight: 1.5,
    color: `${palette.primary.main} !important`,
    '& b': { fontWeight: 600 },
});

export const Actions = styled(Box)({
    gap: '8px',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
});

export const Note = styled('p')({
    margin: 0,
    maxWidth: '60ch',
    fontSize: '12px',
    color: palette.athos.custom02,
});

// ---------- Latest update ----------

export const DemoHeading = styled('p')({
    margin: 0,
    fontSize: '13px',
    color: palette.athos.custom02,
});

export const Pipeline = styled('ol')({
    gap: '8px',
    margin: 0,
    padding: 0,
    listStyle: 'none',
    display: 'grid',
    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
    [theme.breakpoints.down('md')]: { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
});

export type StepState = 'done' | 'now' | 'fail' | 'off' | 'todo';

export const Step = styled('li', {
    shouldForwardProp: (prop) => prop !== 'state',
})<{ state: StepState }>(({ state }) => ({
    gap: '6px',
    padding: '12px',
    display: 'flex',
    minHeight: '92px',
    borderRadius: '10px',
    flexDirection: 'column',
    border: `1px ${state === 'off' ? 'dashed' : 'solid'} ${state === 'done' ? statusTones.ok.soft
        : state === 'now' ? tone.mid
            : state === 'fail' ? palette.red.light2
                : state === 'off' ? lineStrong : line}`,
    backgroundColor: state === 'off' ? 'transparent' : palette.common.white,
    ...(state === 'now' && { boxShadow: `0 0 0 2px ${tone.soft}` }),
    ...(state === 'fail' && { boxShadow: `0 0 0 2px ${statusTones.bad.soft}` }),
    '& b': { fontSize: '13px', fontWeight: 600, color: state === 'off' ? palette.athos.custom01 : palette.primary.main },
    '& small': { fontSize: '12px', color: palette.athos.custom02 },
}));

export const StepMark = styled('span', {
    shouldForwardProp: (prop) => prop !== 'state',
})<{ state: StepState }>(({ state }) => ({
    width: '22px',
    height: '22px',
    display: 'grid',
    fontSize: '11px',
    fontWeight: 600,
    placeItems: 'center',
    borderRadius: '50%',
    color: palette.athos.custom02,
    border: `1px solid ${lineStrong}`,
    '& svg': { fontSize: '13px' },
    ...(state === 'done' && { color: palette.common.white, borderColor: statusTones.ok.deep, backgroundColor: statusTones.ok.deep }),
    ...(state === 'fail' && { color: palette.common.white, borderColor: statusTones.bad.deep, backgroundColor: statusTones.bad.deep }),
    ...(state === 'now' && {
        borderColor: tone.solid,
        borderTopColor: 'transparent',
        animation: `${spin} 1s linear infinite`,
        [reducedMotion]: { animation: 'none' },
    }),
}));

export const DataAge = styled(Box)({
    gap: '12px',
    display: 'flex',
    padding: '12px 14px',
    alignItems: 'center',
    borderRadius: '10px',
    border: `1px solid ${line}`,
    backgroundColor: palette.common.white,
    '& p': { margin: 0, fontSize: '13px', color: palette.athos.custom02 },
    '& p b': { fontWeight: 600, color: palette.primary.main },
});

export const CalendarTile = styled('span')({
    flex: 'none',
    width: '44px',
    height: '48px',
    lineHeight: 1.1,
    display: 'flex',
    borderRadius: '8px',
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'center',
    color: palette.common.white,
    backgroundColor: palette.primary.main,
    '& small': { fontSize: '10px', opacity: 0.7, letterSpacing: '0.06em', textTransform: 'uppercase' },
    '& b': { fontSize: '18px', fontWeight: 600 },
});

export const SalesSection = styled(Box)({
    gap: '12px 16px',
    display: 'flex',
    flexWrap: 'wrap',
    padding: '16px 24px',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTop: `1px solid ${line}`,
});

export const SalesText = styled(Box)({
    gap: '6px',
    minWidth: 0,
    display: 'flex',
    flex: '1 1 360px',
    flexDirection: 'column',
    '& > div': { gap: '10px', display: 'flex', flexWrap: 'wrap', alignItems: 'center' },
    '& > div > b': { fontSize: '14px', fontWeight: 600, color: palette.primary.main },
    '& > p': { margin: 0, fontSize: '13px', color: palette.athos.custom02 },
});

// ---------- Catalog ----------

export const CatalogCard = styled(Box)({
    gap: '14px',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
});

export const CatalogHead = styled(Box)({
    gap: '16px',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
});

export const BigNumber = styled(Box)({
    gap: '10px',
    marginTop: '10px',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'baseline',
    '& b': { fontSize: '32px', fontWeight: 600, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums', color: palette.primary.main },
    '& span': { fontSize: '14px', color: palette.athos.custom02 },
});

export const CustomerChip = styled('span')({
    gap: '10px',
    display: 'flex',
    padding: '6px 14px',
    alignItems: 'center',
    borderRadius: '10px',
    border: `1px solid ${line}`,
    color: palette.athos.custom02,
    backgroundColor: palette.greyColor.custom01,
    '& svg': { fontSize: '18px' },
    '& b': { fontSize: '18px', fontWeight: 600, fontVariantNumeric: 'tabular-nums', color: palette.primary.main },
    '& span': { fontSize: '13px' },
});

const excludedStripes = `repeating-linear-gradient(135deg, ${palette.blueGrey.light4} 0 6px, ${palette.blueGrey.light3} 6px 8px)`;

export const StackBar = styled('div')({
    gap: '2px',
    height: '16px',
    display: 'flex',
    '& > span': { height: '100%', minWidth: '4px' },
    '& > span:first-of-type': { borderRadius: '4px 0 0 4px' },
    '& > span:last-of-type': { borderRadius: '0 4px 4px 0' },
    '& > span:only-of-type': { borderRadius: '4px' },
    '& > .available': { backgroundColor: tone.solid },
    '& > .excluded': { background: excludedStripes },
    '& > .nonvisible': { backgroundColor: palette.greyColor.custom01, border: `1px solid ${line}` },
});

export const Legend = styled(Box)({
    gap: '8px 20px',
    display: 'flex',
    flexWrap: 'wrap',
    fontSize: '13px',
    color: palette.athos.custom02,
    '& > span': { gap: '6px', display: 'inline-flex', alignItems: 'center' },
    '& i': { width: '10px', height: '10px', borderRadius: '3px', display: 'inline-block' },
    '& i.available': { backgroundColor: tone.solid },
    '& i.excluded': { background: excludedStripes },
    '& i.nonvisible': { backgroundColor: palette.greyColor.custom01, border: `1px solid ${line}` },
    '& b': { fontWeight: 600, fontVariantNumeric: 'tabular-nums', color: palette.primary.main },
});

export const Callout = styled(Box)({
    gap: '10px',
    display: 'flex',
    fontSize: '13px',
    padding: '12px 14px',
    borderRadius: '8px',
    alignItems: 'flex-start',
    color: statusTones.warn.deep,
    backgroundColor: statusTones.warn.tint,
    border: `1px solid ${statusTones.warn.soft}`,
    '& svg': { fontSize: '17px', flex: 'none' },
    '& b': { fontWeight: 600 },
});

// ---------- Rule stats ----------

export const StatsCard = styled(Box)({
    gap: '10px',
    display: 'flex',
    padding: '20px 24px',
    flexDirection: 'column',
});

export const StatsHead = styled(Box)({
    gap: '12px',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    '& h2': { margin: 0, fontSize: '16px', fontWeight: 600, color: palette.primary.main },
    '& h3': { margin: 0, fontSize: '14px', fontWeight: 600, color: palette.primary.main },
    '& > span': { fontSize: '13px', color: palette.athos.custom02, fontVariantNumeric: 'tabular-nums' },
});

export const SubSection = styled(Box)({
    gap: '8px',
    display: 'flex',
    paddingTop: '14px',
    flexDirection: 'column',
    borderTop: `1px solid ${line}`,
    '&:first-of-type': { paddingTop: 0, borderTop: 0 },
});

export const AllClear = styled(Box)({
    gap: '10px',
    padding: '14px',
    display: 'flex',
    fontSize: '13px',
    borderRadius: '10px',
    alignItems: 'flex-start',
    color: palette.athos.custom02,
    border: `1px dashed ${lineStrong}`,
    '& svg': { flex: 'none', fontSize: '18px', color: statusTones.ok.deep },
    '& b': { display: 'block', marginBottom: '2px', fontWeight: 600, color: palette.primary.main },
});

// Header matches the console's data tables (14px, 500, athos.custom02, athos.custom08 rule).
export const BarTable = styled('table')({
    width: '100%',
    borderCollapse: 'collapse',
    '& th': {
        height: '40px',
        padding: '0 12px',
        fontSize: '14px',
        fontWeight: 500,
        textAlign: 'left',
        color: palette.athos.custom02,
        borderBottom: `1px solid ${palette.athos.custom08}`,
    },
    '& td': {
        fontSize: '14px',
        padding: '9px 12px',
        verticalAlign: 'middle',
        overflowWrap: 'anywhere',
        color: palette.primary.main,
        borderBottom: `1px solid ${line}`,
    },
});

export const SortButton = styled('button')({
    gap: '4px',
    border: 0,
    padding: '4px 0',
    font: 'inherit',
    color: 'inherit',
    cursor: 'pointer',
    background: 'none',
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    '&::before': { content: '""', position: 'absolute', inset: '-6px' },
    '& svg': { fontSize: '15px', opacity: 0.45 },
    '&[aria-pressed="true"] svg': { opacity: 1 },
});

export const CountBar = styled('span')({
    gap: '12px',
    display: 'grid',
    alignItems: 'center',
    gridTemplateColumns: 'minmax(0, 1fr) 64px',
    '& > span:first-of-type > i': {
        height: '8px',
        minWidth: '2px',
        display: 'block',
        borderRadius: '0 4px 4px 0',
        backgroundColor: tone.solid,
    },
    '& > span:last-of-type': { textAlign: 'right', fontWeight: 500, fontVariantNumeric: 'tabular-nums' },
});

export const EmptyRow = styled(Box)({
    padding: '20px 16px',
    textAlign: 'center',
    fontSize: '13px',
    color: palette.athos.custom02,
    '& b': { display: 'block', marginBottom: '2px', fontWeight: 600, color: palette.primary.main },
});

export const Pager = styled(Box)({
    gap: '16px',
    display: 'flex',
    flexWrap: 'wrap',
    fontSize: '12px',
    padding: '10px 4px 0',
    alignItems: 'center',
    justifyContent: 'flex-end',
    color: palette.athos.custom02,
    '& label': { gap: '8px', display: 'inline-flex', alignItems: 'center' },
    '& .MuiInputBase-root': { height: '30px', fontSize: '13px' },
    '& > span': { fontVariantNumeric: 'tabular-nums' },
});
