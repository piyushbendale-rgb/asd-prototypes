import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import { Explain, tone } from '@/components/ui/pages/personalization-settings/similarity-settings/styles/Cards.style';

// PROTOTYPE: new for the Generator Settings page (reference: generator-settings-split.html). Cards, kicker,
// explain column and preview panel come from similarity-settings/styles/Cards.style so the rules, similarity
// and generator pages read as one; everything here is specific to the generator's controls and previews.

const line = 'rgba(40, 62, 87, 0.12)';
const lineStrong = 'rgba(40, 62, 87, 0.2)';
const warn = theme.palette.error.main;
const alphaTone = alpha(tone.solid, 0.16);

// ---------- Shared ----------

// A card's text head when the controls sit full width underneath it.
export const CardHead = styled(Explain)({
    paddingBottom: '20px',
    '& > p': { maxWidth: '70ch' },
});

export const CardSection = styled(Box)({
    padding: '20px 24px',
    borderTop: `1px solid ${line}`,
});

// A whole-number box with its unit inside, as in the console's Generator Settings tab.
export const NumberBox = styled(Box)({
    flex: 'none',
    '& .MuiInputBase-root': {
        height: '36px',
        fontSize: '14px',
        fontWeight: 500,
        backgroundColor: theme.palette.common.white,
        color: theme.palette.primary.main,
    },
    '& .MuiOutlinedInput-root.MuiInputBase-adornedEnd': { paddingRight: '12px' },
    '& .MuiInputAdornment-root p': { fontSize: '14px', fontWeight: 500, color: theme.palette.athos.custom02 },
    '& input': { fontVariantNumeric: 'tabular-nums' },
});

export const Message = styled('span', {
    shouldForwardProp: (prop) => prop !== 'error',
})<{ error?: boolean }>(({ error }) => ({
    gap: '4px',
    display: 'flex',
    flexWrap: 'wrap',
    fontSize: '13px',
    alignItems: 'baseline',
    color: error ? warn : theme.palette.athos.custom02,
    '& .changed': { fontWeight: 500, color: tone.deep },
    '& .default': { color: theme.palette.athos.custom01 },
}));

export const ResetLink = styled('button')({
    border: 0,
    padding: 0,
    fontSize: '12px',
    fontWeight: 500,
    cursor: 'pointer',
    position: 'relative',
    background: 'none',
    fontFamily: 'inherit',
    textDecoration: 'underline',
    textUnderlineOffset: '2px',
    color: theme.palette.athos.custom03,
    // Bigger hit area than the text.
    '&::before': { content: '""', position: 'absolute', inset: '-12px -6px' },
});

// ---------- History ----------

export const SourceRow = styled(Box)({
    padding: '14px 0',
    borderTop: `1px solid ${line}`,
    '&:first-of-type': { borderTop: 0, paddingTop: 0 },
    '&:last-of-type': { paddingBottom: 0 },
});

export const SourceGrid = styled(Box)({
    gap: '8px 24px',
    display: 'grid',
    alignItems: 'center',
    gridTemplateColumns: '200px minmax(0, 1fr) 250px',
    '& > .message': { gridColumn: '2 / -1' },
    [theme.breakpoints.down('laptop')]: {
        gridTemplateColumns: '170px minmax(0, 1fr)',
        '& > .value': { gridColumn: 2 },
    },
});

export const SourceName = styled('label')({
    gap: '10px',
    minWidth: 0,
    display: 'flex',
    cursor: 'pointer',
    alignItems: 'center',
    '& b': { display: 'block', fontWeight: 600, fontSize: '14px', color: theme.palette.primary.main },
    '& small': { display: 'block', fontSize: '12px', color: theme.palette.athos.custom02 },
});

export const SourceIcon = styled('span')({
    flex: 'none',
    width: '28px',
    height: '28px',
    display: 'grid',
    borderRadius: '8px',
    placeItems: 'center',
    color: tone.deep,
    backgroundColor: tone.tint,
    border: `1px solid ${tone.soft}`,
    '& svg': { fontSize: '16px' },
});

export const SliderBox = styled(Box)({
    position: 'relative',
    paddingBottom: '20px',
    '& .MuiSlider-root': {
        height: '8px',
        display: 'block',
        padding: '10px 0',
        color: tone.solid,
    },
    '& .MuiSlider-rail': { opacity: 1, backgroundColor: line },
    '& .MuiSlider-track': { border: 0, backgroundColor: tone.solid },
    '& .MuiSlider-thumb': {
        width: '22px',
        height: '22px',
        color: theme.palette.common.white,
        border: `2px solid ${tone.solid}`,
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.2)',
        '&:hover, &.Mui-focusVisible': { boxShadow: `0 0 0 6px ${alphaTone}` },
        '&.Mui-active': { boxShadow: `0 0 0 8px ${alphaTone}` },
    },
});

export const Ticks = styled('span')({
    left: '11px',
    right: '11px',
    bottom: 0,
    height: '16px',
    fontSize: '12px',
    position: 'absolute',
    color: theme.palette.athos.custom02,
    '& > span': { top: 0, position: 'absolute', whiteSpace: 'nowrap', transform: 'translateX(-50%)' },
    '& > span:first-of-type': { transform: 'translateX(-11px)' },
    '& > span:last-of-type': { transform: 'translateX(calc(-100% + 11px))' },
    '& > .default': {
        fontWeight: 500,
        color: theme.palette.primary.main,
        '&::before': {
            content: '""',
            top: '-9px',
            left: '50%',
            width: '2px',
            height: '6px',
            marginLeft: '-1px',
            borderRadius: '1px',
            position: 'absolute',
            backgroundColor: theme.palette.athos.custom01,
        },
    },
});

export const ValueBox = styled(Box)({
    gap: '12px',
    display: 'flex',
    alignItems: 'center',
    '& .MuiFormControl-root': { width: '136px' },
});

export const Plain = styled('span')({
    fontSize: '13px',
    whiteSpace: 'nowrap',
    color: theme.palette.athos.custom02,
});

// An option that belongs to a window (top searches under Searches, Universal group under Trending).
export const Extra = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'off' && prop !== 'asSwitch',
})<{ off?: boolean; asSwitch?: boolean }>(({ off, asSwitch }) => ({
    gap: '4px 12px',
    margin: '12px 0 0 224px',
    padding: '10px 12px',
    borderRadius: '8px',
    border: `1px solid ${line}`,
    backgroundColor: theme.palette.greyColor.custom01,
    ...(asSwitch
        ? { display: 'flex', alignItems: 'flex-start' }
        : { display: 'grid', alignItems: 'center', gridTemplateColumns: 'minmax(0, 1fr) 180px' }),
    '& > label, & b': { display: 'block', fontSize: '14px', fontWeight: 500, color: theme.palette.primary.main },
    '& small': { display: 'block', fontSize: '11px', fontWeight: 400, color: theme.palette.athos.custom01 },
    '& .hint, & .text > span': { fontSize: '12px', color: theme.palette.athos.custom02 },
    '& > .hint, & > .message': { gridColumn: '1 / -1' },
    '& .MuiSwitch-root': { flex: 'none', marginTop: '-6px', marginLeft: '-10px', marginRight: '-6px' },
    ...(off && { '& > label, & .MuiFormControl-root': { opacity: 0.55 } }),
    [theme.breakpoints.down('laptop')]: { marginLeft: '194px' },
}));

// ---------- Quality ----------

export const QualityFields = styled(Box)({
    gap: '16px',
    marginTop: '4px',
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
});

export const Field = styled(Box)({
    gap: '4px',
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    '& > label': { fontSize: '14px', lineHeight: 1.5, color: theme.palette.primary.main },
    '& .MuiFormControl-root': { width: '100%' },
});

export const Pairs = styled('div')({
    gap: '6px',
    display: 'flex',
    flexDirection: 'column',
});

export const Pair = styled('div', {
    shouldForwardProp: (prop) => prop !== 'out',
})<{ out?: boolean }>(({ out }) => ({
    gap: '10px',
    display: 'grid',
    padding: '8px 12px',
    alignItems: 'center',
    borderRadius: '10px',
    gridTemplateColumns: 'auto minmax(0, 1fr) 76px 92px 84px',
    border: `1px ${out ? 'dashed' : 'solid'} ${out ? lineStrong : line}`,
    backgroundColor: out ? 'transparent' : theme.palette.common.white,
    transition: 'background-color 150ms ease-out, border-color 150ms ease-out',
    '& > .name': {
        fontSize: '13px',
        fontWeight: 500,
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
        color: out ? theme.palette.athos.custom01 : theme.palette.primary.main,
    },
    ...(out && { '& > .tile': { opacity: 0.5 } }),
}));

export const Metric = styled('span', {
    shouldForwardProp: (prop) => prop !== 'low',
})<{ low?: boolean }>(({ low }) => ({
    fontSize: '12px',
    textAlign: 'right',
    fontVariantNumeric: 'tabular-nums',
    fontWeight: low ? 600 : 400,
    color: low ? warn : theme.palette.athos.custom02,
}));

export const Verdict = styled('span', {
    shouldForwardProp: (prop) => prop !== 'no' && prop !== 'start',
})<{ no?: boolean; start?: boolean }>(({ no, start }) => ({
    gap: '4px',
    fontSize: start ? '11px' : '12px',
    fontWeight: 500,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: start ? 'flex-start' : 'flex-end',
    color: no ? theme.palette.athos.custom01 : tone.deep,
    ...(start && { marginTop: 'auto' }),
    '& svg': { fontSize: '13px' },
}));

export const Tally = styled('p', {
    shouldForwardProp: (prop) => prop !== 'none',
})<{ none?: boolean }>(({ none }) => ({
    gap: '6px',
    margin: '6px 0 0',
    fontSize: '13px',
    display: 'inline-flex',
    alignItems: 'center',
    color: none ? warn : tone.deep,
    '& b': { fontWeight: 600, fontVariantNumeric: 'tabular-nums' },
    '& svg': { fontSize: '16px' },
}));

// ---------- Matching ----------

export const RuleColumns = styled(Box)({
    gap: '24px',
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    [theme.breakpoints.down('laptop')]: { gridTemplateColumns: 'minmax(0, 1fr)' },
    '& fieldset': { border: 0, margin: 0, padding: 0, minWidth: 0 },
    '& legend': { padding: 0, marginBottom: '4px', fontSize: '14px', fontWeight: 600, color: theme.palette.primary.main },
    '& .help': { margin: '0 0 10px', fontSize: '13px', color: theme.palette.athos.custom02 },
});

export const RuleOption = styled('label', {
    shouldForwardProp: (prop) => prop !== 'checked',
})<{ checked?: boolean }>(({ checked }) => ({
    gap: '10px',
    display: 'grid',
    cursor: 'pointer',
    padding: '6px 12px 6px 4px',
    alignItems: 'center',
    borderRadius: '8px',
    gridTemplateColumns: 'auto 92px minmax(0, 1fr)',
    border: `1px solid ${checked ? tone.mid : line}`,
    backgroundColor: checked ? tone.tint : theme.palette.common.white,
    transition: 'background-color 150ms ease-out, border-color 150ms ease-out',
    '& + &': { marginTop: '6px' },
    '& .MuiRadio-root': { padding: '6px' },
    '& .MuiRadio-root.Mui-checked': { color: tone.solid },
    '& code': { fontSize: '13px', fontWeight: 600, fontFamily: 'ui-monospace, "SF Mono", Consolas, monospace', color: theme.palette.primary.main },
    '& > span:last-of-type': { fontSize: '13px', color: checked ? tone.deep : theme.palette.athos.custom02 },
    '& .default': { marginLeft: '6px', fontSize: '11px', color: theme.palette.athos.custom01 },
}));

export const Example = styled(Box)({
    gap: '8px',
    marginTop: '12px',
    padding: '14px',
    display: 'flex',
    borderRadius: '10px',
    flexDirection: 'column',
    backgroundColor: tone.tint,
    border: `1px solid ${tone.soft}`,
});

export const ExampleHeading = styled(Box)({
    gap: '8px',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    '& > .text': { flex: 1, minWidth: 0, fontSize: '12px', color: theme.palette.athos.custom02 },
    '& > .text b': { fontWeight: 600, color: theme.palette.primary.main },
    '& code': {
        padding: '3px 6px',
        borderRadius: '5px',
        fontSize: '12px',
        fontWeight: 600,
        fontFamily: 'ui-monospace, "SF Mono", Consolas, monospace',
        color: tone.deep,
        border: `1px solid ${tone.soft}`,
        backgroundColor: theme.palette.common.white,
    },
    '& > .count': { width: '100%', fontSize: '12px', color: theme.palette.athos.custom02 },
    '& > .count b': { fontWeight: 600, color: tone.deep, fontVariantNumeric: 'tabular-nums' },
});

export const SimilarStrip = styled('div')({
    gap: '8px',
    display: 'grid',
    gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
});

export const SimilarCard = styled('div', {
    shouldForwardProp: (prop) => prop !== 'no',
})<{ no?: boolean }>(({ no }) => ({
    gap: '5px',
    minWidth: 0,
    padding: '10px',
    display: 'flex',
    borderRadius: '10px',
    flexDirection: 'column',
    border: `1px ${no ? 'dashed' : 'solid'} ${no ? lineStrong : line}`,
    backgroundColor: no ? 'transparent' : theme.palette.common.white,
    '& > .name': {
        fontSize: '12px',
        fontWeight: 500,
        lineHeight: 1.3,
        overflow: 'hidden',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        color: no ? theme.palette.athos.custom01 : theme.palette.primary.main,
    },
    '& > .attributes': { fontSize: '11px', lineHeight: 1.35, color: theme.palette.athos.custom02 },
    ...(no && { '& > .tile': { opacity: 0.5 } }),
}));
