import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export type ChangeDirection = 'up' | 'down' | 'flat' | 'new';

const border = `1px solid ${theme.palette.athos.custom08}`;

// ---- Shared ------------------------------------------------------------------------------------------------------

export const SparklineSvg = styled('svg')({
    flexShrink: 0,
    display: 'block',
    overflow: 'visible',
    polyline: {
        fill: 'none',
        strokeWidth: 1.5,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        stroke: theme.palette.athos.custom03,
        vectorEffect: 'non-scaling-stroke',
    },
    polygon: {
        stroke: 'none',
        fill: theme.palette.athos.custom07,
        opacity: 0.6,
    },
});

// Up green, down red (both AA on white at 12px), no change or "New" grey. The arrow is an icon before the number.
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
            gap: '1px',
            fontSize: '12px',
            fontWeight: 500,
            lineHeight: '18px',
            alignItems: 'center',
            display: 'inline-flex',
            whiteSpace: 'nowrap',
            fontVariantNumeric: 'tabular-nums',
            color: direction === 'up'
                ? theme.palette.green.dark3
                : direction === 'down'
                    ? theme.palette.red.dark2
                    : theme.palette.athos.custom02,
            svg: {
                width: '18px',
                height: '18px',
                margin: '0 -2px 0 -4px',
            },
        }
    )
);

// "—" when the numbers couldn't load.
export const NoStats = styled(Box)({
    color: theme.palette.greyColor.dark,
});

// ---- Performance summary (above the list) ----------------------------------------------------------------------

export const SummaryCard = styled(Box)({
    border,
    padding: '16px',
    borderRadius: '4px',
    margin: '0 24px 24px',
    width: 'calc(100% - 48px)',
    backgroundColor: theme.palette.primary.contrastText,
});

export const SummaryHeader = styled(Box)({
    gap: '16px',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginBottom: '16px',
});

export const SummaryTitle = styled('h2')({
    margin: 0,
    fontSize: '16px',
    fontWeight: 600,
    lineHeight: '24px',
    color: theme.palette.primary.main,
});

export const SummaryHint = styled(Box)({
    marginLeft: 'auto',
    fontSize: '13px',
    lineHeight: '20px',
    color: theme.palette.athos.custom02,
});

// Four numbers in a row, sharing one border; each one sorts the table by itself.
export const TileGrid = styled(Box)({
    border,
    display: 'grid',
    overflow: 'hidden',
    borderRadius: '4px',
    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
});

export const Tile = styled('button',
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
            border: 0,
            minWidth: 0,
            gap: '2px',
            display: 'flex',
            cursor: 'pointer',
            font: 'inherit',
            textAlign: 'left',
            padding: '12px 16px 10px',
            flexDirection: 'column',
            color: theme.palette.primary.main,
            borderRight: border,
            // The tile the table is sorted by: tinted, with a rule along its foot.
            boxShadow: selected ? `inset 0 -2px 0 ${theme.palette.athos.custom03}` : 'none',
            backgroundColor: selected ? theme.palette.athos.custom04 : theme.palette.primary.contrastText,
            '&:last-of-type': {
                borderRight: 0,
            },
            '&:hover': {
                backgroundColor: theme.palette.athos.custom04,
            },
            '&:focus-visible': {
                outline: `2px solid ${theme.palette.athos.custom03}`,
                outlineOffset: '-2px',
            },
            '& > svg': {
                marginTop: '8px',
            },
        }
    )
);

export const TileLabel = styled('span')({
    fontSize: '13px',
    lineHeight: '20px',
    color: theme.palette.athos.custom02,
});

export const TileValue = styled('span')({
    fontSize: '24px',
    fontWeight: 500,
    lineHeight: '32px',
    fontVariantNumeric: 'tabular-nums',
});

export const TileChange = styled('span')({
    gap: '6px',
    display: 'flex',
    alignItems: 'center',
    fontSize: '12px',
    lineHeight: '18px',
    color: theme.palette.athos.custom02,
});

// "Show placements, devices and campaigns": a text button centred under the tiles.
export const ExpandRow = styled(Box)({
    display: 'flex',
    justifyContent: 'center',
    marginTop: '8px',
    marginBottom: '-8px',
    '& button': {
        textTransform: 'none',
    },
});

export const Breakdowns = styled(Box)({
    gap: '32px',
    display: 'grid',
    marginTop: '20px',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
});

export const BreakdownHead = styled(Box)({
    display: 'flex',
    alignItems: 'baseline',
    marginBottom: '8px',
    justifyContent: 'space-between',
    '& > :first-of-type': {
        fontSize: '14px',
        fontWeight: 600,
        lineHeight: '20px',
        color: theme.palette.primary.main,
    },
    '& > :last-of-type': {
        fontSize: '12px',
        lineHeight: '18px',
        color: theme.palette.athos.custom02,
    },
});

// One placement: name and clicks, its CTR at the right, and a bar for the CTR against the best placement.
export const PlacementRow = styled(Box)({
    padding: '6px 0',
    fontSize: '13px',
    lineHeight: '20px',
    color: theme.palette.primary.main,
    '& > div:first-of-type': {
        display: 'flex',
        marginBottom: '4px',
        justifyContent: 'space-between',
        fontVariantNumeric: 'tabular-nums',
    },
    '& small': {
        fontSize: '13px',
        color: theme.palette.athos.custom02,
    },
});

export const Bar = styled(Box)({
    height: '6px',
    overflow: 'hidden',
    borderRadius: '3px',
    backgroundColor: theme.palette.athos.custom08,
    '& > span': {
        height: '100%',
        display: 'block',
        borderRadius: '3px',
        backgroundColor: theme.palette.athos.custom03,
    },
});

// Desktop and phones: one bar split by clicks, then a legend with each side's clicks and CTR.
export const DeviceBar = styled(Box)({
    gap: '2px',
    height: '10px',
    display: 'flex',
    marginTop: '6px',
    '& > span': {
        borderRadius: '2px',
    },
    '& > span:first-of-type': {
        backgroundColor: theme.palette.athos.custom03,
    },
    '& > span:last-of-type': {
        backgroundColor: theme.palette.primary.main,
    },
});

export const DeviceLegend = styled(Box)({
    gap: '16px',
    display: 'grid',
    margin: '8px 0 12px',
    gridTemplateColumns: '1fr 1fr',
    fontSize: '13px',
    lineHeight: '20px',
    fontVariantNumeric: 'tabular-nums',
    color: theme.palette.primary.main,
    '& small': {
        gap: '6px',
        display: 'flex',
        alignItems: 'center',
        fontSize: '12px',
        color: theme.palette.athos.custom02,
    },
    '& small::before': {
        content: '""',
        width: '10px',
        height: '10px',
        borderRadius: '2px',
    },
    '& > div:first-of-type small::before': {
        backgroundColor: theme.palette.athos.custom03,
    },
    '& > div:last-of-type small::before': {
        backgroundColor: theme.palette.primary.main,
    },
});

export const SmallNote = styled(Box)({
    fontSize: '12px',
    lineHeight: '18px',
    color: theme.palette.athos.custom02,
});

// Top campaigns: a plain table in the console's type.
export const CampaignTable = styled('table')({
    width: '100%',
    fontSize: '13px',
    lineHeight: '20px',
    borderCollapse: 'collapse',
    fontVariantNumeric: 'tabular-nums',
    color: theme.palette.primary.main,
    td: {
        padding: '7px 0',
        textAlign: 'right',
        borderBottom: border,
    },
    'tr:last-of-type td': {
        borderBottom: 0,
    },
    'td:first-of-type': {
        textAlign: 'left',
        paddingRight: '12px',
    },
    'td:last-of-type': {
        width: '64px',
        color: theme.palette.athos.custom02,
    },
});

// ---- List toolbar ----------------------------------------------------------------------------------------------

// Setup / Performance: which columns the table shows. The chosen one is filled, as a console contained button.
export const ViewToggle = styled(Box)({
    flexShrink: 0,
    '& .MuiButton-root': {
        height: '40px',
        padding: '0 16px',
        whiteSpace: 'nowrap',
    },
    '& .MuiButton-outlined + .MuiButton-root, & .MuiButton-contained + .MuiButton-root': {
        marginLeft: 0,
    },
});

export const BannerCount = styled(Box)({
    marginLeft: 'auto',
    fontSize: '13px',
    whiteSpace: 'nowrap',
    color: theme.palette.athos.custom02,
});

// ---- Table: Performance view ------------------------------------------------------------------------------------

// A number, right-aligned in same-width digits, with its change under it.
export const NumberCell = styled(Box)({
    width: '100%',
    display: 'flex',
    textAlign: 'right',
    alignItems: 'flex-end',
    flexDirection: 'column',
    whiteSpace: 'nowrap',
    fontVariantNumeric: 'tabular-nums',
    color: theme.palette.primary.main,
});

// The status label, with "Live 7 of 30 days" under it when the banner only showed for part of the period.
export const StatusBlock = styled(Box)({
    gap: '4px',
    display: 'flex',
    alignItems: 'flex-start',
    flexDirection: 'column',
    '& > span:last-of-type:not(.MuiChip-root)': {
        fontSize: '12px',
        lineHeight: '18px',
        whiteSpace: 'nowrap',
        color: theme.palette.athos.custom02,
    },
});

// Why a banner has no numbers. Runs on across the empty number columns to its right.
export const NoDataMessage = styled(Box)({
    fontSize: '13px',
    lineHeight: '20px',
    whiteSpace: 'nowrap',
    position: 'relative',
    zIndex: 1,
    color: theme.palette.athos.custom02,
});

export const FooterLabel = styled(Box)({
    fontWeight: 500,
    whiteSpace: 'nowrap',
    color: theme.palette.primary.main,
});
