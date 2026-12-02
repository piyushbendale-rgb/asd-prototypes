import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export type ChangeDirection = 'up' | 'down' | 'flat' | 'new';

// ---- List: the Performance column ------------------------------------------------------------------------------

// The column header: a compact dropdown naming the metric, in the header's own type, no box or underline.
export const MetricHeaderBox = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    '& .MuiFormControl-root': {
        width: 'auto',
    },
    // '&&' to beat MUI's standard input, which leaves room for a floating label above it.
    '&& .MuiInputBase-root': {
        marginTop: 0,
        fontSize: '14px',
        fontWeight: 500,
        color: 'inherit',
        height: 'auto',
    },
    '&& .MuiSelect-select': {
        padding: '0 24px 0 0',
        minHeight: 0,
        lineHeight: '20px',
        backgroundColor: 'transparent',
    },
    '& .MuiSvgIcon-root': {
        right: 0,
        color: theme.palette.athos.custom02,
    },
});

// The cell is one button: value, sparkline, change. Hover tints it like a row action so it reads as clickable.
export const PerformanceButton = styled('button')({
    gap: '10px',
    border: 0,
    margin: '0 -8px',
    padding: '6px 8px',
    display: 'flex',
    cursor: 'pointer',
    font: 'inherit',
    color: 'inherit',
    textAlign: 'left',
    alignItems: 'center',
    borderRadius: '4px',
    whiteSpace: 'nowrap',
    background: 'transparent',
    '&:hover': {
        backgroundColor: theme.palette.athos.custom07,
    },
    '&:focus-visible': {
        outline: `2px solid ${theme.palette.athos.custom03}`,
        outlineOffset: '0',
    },
});

// Same-width digits so values line up down the column.
export const PerformanceValue = styled('span')({
    minWidth: '64px',
    fontWeight: 500,
    fontVariantNumeric: 'tabular-nums',
    color: theme.palette.primary.main,
});

// "—" for a banner that wasn't showing in the period: lighter, so real numbers stand out.
export const NoStats = styled(Box)({
    color: theme.palette.greyColor.dark,
});

export const SparklineSvg = styled('svg')({
    flexShrink: 0,
    overflow: 'visible',
    polyline: {
        fill: 'none',
        strokeWidth: 1.5,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        stroke: theme.palette.athos.custom03,
    },
});

// Up green, down red (both AA on white at 13px), no change or "New" grey.
export const ChangeText = styled('span',
    {
        shouldForwardProp: (prop) => prop !== 'direction'
    }
)<
    {
        direction: ChangeDirection
    }
>(
    (
        {
            direction
        }
    ) => (
        {
            fontSize: '13px',
            fontWeight: 500,
            fontVariantNumeric: 'tabular-nums',
            color: direction === 'up'
                ? theme.palette.green.dark3
                : direction === 'down'
                    ? theme.palette.red.dark2
                    : theme.palette.athos.custom02,
        }
    )
);

// ---- Drawer ----------------------------------------------------------------------------------------------------

// Header and footer as the search preview's facet drawer (search-preview/facet-drawer/styles), at 520px so the chart
// and the campaign table have room.
export const DRAWER_WIDTH = 520;

export const DrawerHeader = styled(Box)({
    gap: '16px',
    display: 'flex',
    padding: '24px',
    alignItems: 'flex-start',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    // The console IconButton wraps its button in a Box.
    '& > :last-child': {
        marginLeft: 'auto',
    },
    '& > :last-child button': {
        padding: 0,
        color: theme.palette.athos.custom02,
    },
});

export const DrawerTitleBlock = styled(Box)({
    minWidth: 0,
    gap: '6px',
    display: 'flex',
    flexDirection: 'column',
});

export const DrawerEyebrow = styled(Box)({
    fontSize: '12px',
    lineHeight: '18px',
    color: theme.palette.athos.custom02,
});

export const DrawerTitle = styled(Box)({
    fontSize: '16px',
    fontWeight: 700,
    lineHeight: '24px',
    whiteSpace: 'normal',
    color: theme.palette.athos.custom05,
});

export const DrawerMeta = styled(Box)({
    gap: '8px',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    fontSize: '13px',
    color: theme.palette.athos.custom02,
});

export const DrawerBody = styled(Box)({
    flex: 1,
    gap: '24px',
    display: 'flex',
    padding: '24px',
    overflowY: 'auto',
    whiteSpace: 'normal',
    flexDirection: 'column',
});

export const DrawerFooter = styled(Box)({
    gap: '10px',
    display: 'flex',
    padding: '16px 24px',
    justifyContent: 'flex-end',
    borderTop: `1px solid ${theme.palette.athos.custom08}`,
    backgroundColor: theme.palette.primary.contrastText,
});

export const SectionTitle = styled(Box)({
    fontSize: '14px',
    fontWeight: 600,
    lineHeight: '20px',
    marginBottom: '12px',
    color: theme.palette.primary.main,
});

// The period dropdown sits above the numbers, left-aligned.
export const DrawerPeriod = styled(Box)({
    width: '264px',
    '& .MuiInputBase-root': {
        height: '40px',
    },
});

// Four numbers in a 2 × 2 grid; each one picks the chart's metric.
export const KpiGrid = styled(Box)({
    gap: '12px',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
});

export const KpiTile = styled('button',
    {
        shouldForwardProp: (prop) => prop !== 'selected'
    }
)<
    {
        selected: boolean
    }
>(
    (
        {
            selected
        }
    ) => (
        {
            gap: '4px',
            display: 'flex',
            cursor: 'pointer',
            font: 'inherit',
            textAlign: 'left',
            padding: '12px 16px',
            borderRadius: '4px',
            flexDirection: 'column',
            color: theme.palette.primary.main,
            backgroundColor: selected ? theme.palette.athos.custom04 : theme.palette.primary.contrastText,
            border: `1px solid ${selected ? theme.palette.athos.custom03 : theme.palette.athos.custom07}`,
            '&:hover': {
                borderColor: theme.palette.athos.custom03,
            },
            '&:focus-visible': {
                outline: `2px solid ${theme.palette.athos.custom03}`,
                outlineOffset: '2px',
            },
        }
    )
);

export const KpiLabel = styled('span')({
    fontSize: '12px',
    lineHeight: '18px',
    color: theme.palette.athos.custom02,
});

export const KpiValue = styled('span')({
    fontSize: '20px',
    fontWeight: 600,
    lineHeight: '28px',
    fontVariantNumeric: 'tabular-nums',
});

// Same height and bar colour as the dashboard's daily revenue chart (dashboard/google-analytics-insights).
export const ChartBox = styled(Box)({
    height: 200,
    width: '100%',
    marginLeft: '-8px',
});

export const SmallNote = styled(Box)({
    fontSize: '12px',
    lineHeight: '18px',
    color: theme.palette.athos.custom02,
});

// The by-campaign breakdown: a plain table in the console's type.
export const BreakdownTable = styled('table')({
    width: '100%',
    fontSize: '13px',
    borderCollapse: 'collapse',
    fontVariantNumeric: 'tabular-nums',
    color: theme.palette.primary.main,
    'th, td': {
        padding: '8px 0',
        textAlign: 'right',
        borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    },
    'th:first-of-type, td:first-of-type': {
        textAlign: 'left',
        paddingRight: '12px',
    },
    th: {
        fontSize: '12px',
        fontWeight: 500,
        color: theme.palette.athos.custom02,
    },
    'td small': {
        display: 'block',
        fontSize: '12px',
        color: theme.palette.athos.custom02,
    },
});

// Desktop vs phones: two rows, each a label, a share bar and its numbers.
export const DeviceRow = styled(Box)({
    gap: '12px',
    display: 'grid',
    alignItems: 'center',
    fontSize: '13px',
    padding: '6px 0',
    gridTemplateColumns: '64px 1fr 200px',
    color: theme.palette.primary.main,
    '& > span:last-of-type': {
        textAlign: 'right',
        fontVariantNumeric: 'tabular-nums',
        color: theme.palette.athos.custom02,
    },
});

export const ShareBar = styled(Box)({
    height: '8px',
    overflow: 'hidden',
    borderRadius: '4px',
    backgroundColor: theme.palette.athos.custom08,
    '& > span': {
        height: '100%',
        display: 'block',
        borderRadius: '4px',
        backgroundColor: theme.palette.athos.custom03,
    },
});
