import theme from '@/components/theme';
import { styled } from '@mui/material';
import { BannerStatus } from '@/models/Banner';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiGrid from '@/components/ui/common/elements/layout/Grid';
import Chip from '@/components/ui/common/elements/data-display/Chip';

export const Grid = styled(MuiGrid)({
    width: '100%',
    margin: 0,
    '& > :first-of-type': {
        width: '100%',
        padding: 0,
        // The page scrolls, not the table (the console caps tables at the screen height).
        '.MuiTableContainer-root': {
            maxHeight: 'none',
        },
    },
    // Breathing space: 12px above and below each row's content (the console table's cells are 2px, set by
    // `.MuiPaper-root .MuiTableCell-root` in the data table, hence the doubled class to win).
    '&& .MuiTableBody-root td.MuiTableCell-root': {
        paddingTop: '12px',
        paddingBottom: '12px',
    },
});

// "No banners match" under the toolbar, with the table's side padding.
export const NoDataWrap = styled(Box)({
    width: '100%',
});

export const BannerCell = styled(Box)({
    gap: '12px',
    minWidth: 0,
    display: 'flex',
    alignItems: 'center',
    '& > :last-child': {
        minWidth: 0,
    }
});

// Name and the mobile mark on one line; long names wrap left-aligned (the action cell centres text by default).
export const NameRow = styled(Box)({
    minWidth: 0,
    display: 'flex',
    alignItems: 'center',
    '& > div:first-of-type': {
        width: 'auto',
        minWidth: 0,
    },
    '& button': {
        fontWeight: 600,
        textAlign: 'left',
        lineHeight: '20px',
    }
});

// Name on the first line, type and mobile mark on the second.
export const NameBlock = styled(Box)({
    gap: '2px',
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    '& > :last-child': {
        fontSize: '12px',
        lineHeight: '18px',
        color: theme.palette.athos.custom02,
    },
});

export const Thumbnail = styled(Box)({
    flexShrink: 0,
    width: '72px',
    height: '36px',
    display: 'flex',
    overflow: 'hidden',
    borderRadius: '4px',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.palette.athos.custom02,
    backgroundColor: theme.palette.athos.custom04,
    border: `1px solid ${theme.palette.athos.custom08}`,
    img: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    },
    svg: {
        width: '18px',
        height: '18px',
    }
});

export const TypeCell = styled(Box)({
    gap: '6px',
    display: 'flex',
    alignItems: 'center',
    svg: {
        width: '16px',
        height: '16px',
        color: theme.palette.athos.custom02,
    }
});

export const ChipBox = styled(Box)({
    gap: '4px',
    display: 'flex',
    flexWrap: 'wrap',
});

// Same look as the access-level chips in User Management.
export const PlacementChip = styled(Chip)({
    height: '18px',
    padding: '0 4px',
    fontSize: '12px',
    fontWeight: 400,
    lineHeight: '18px',
    borderRadius: '4px',
    color: theme.palette.primary.main,
    backgroundColor: theme.palette.athos.custom07,
});

// Same colours as a campaign's status (campaigns/styles CampaignActive): Ended in red, Disabled in grey.
export const StatusText = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'status'
    }
)<
    {
        status: BannerStatus
    }
>(
    (
        {
            status
        }
    ) => (
        {
            color: status === BannerStatus.EXPIRED
                ? theme.palette.dev.custom03
                : status === BannerStatus.OFF
                    ? theme.palette.greyColor.dark
                    : 'inherit'
        }
    )
);

// Status as a label: a solid pill with white text. The shades are the brightest of each theme scale where
// white 13px / 400 text still passes AA (4.5:1): Active green.dark3 (5.1), Scheduled blue.dark2 (4.6),
// Ended and Disabled blueGrey.dark (neither is an error, so both are the same slate grey). Draft is the light
// blueGrey.light4 with blueGrey.dark4 text (12.4:1), so an unfinished banner reads as not yet real.
const STATUS_CHIP: Record<BannerStatus, { color: string; background: string }> = {
    [BannerStatus.LIVE]: { color: theme.palette.primary.contrastText as string, background: theme.palette.green.dark3 as string },
    [BannerStatus.SCHEDULED]: { color: theme.palette.primary.contrastText as string, background: theme.palette.blue.dark2 as string },
    [BannerStatus.EXPIRED]: { color: theme.palette.primary.contrastText as string, background: theme.palette.blueGrey.dark as string },
    [BannerStatus.OFF]: { color: theme.palette.primary.contrastText as string, background: theme.palette.blueGrey.dark as string },
    [BannerStatus.DRAFT]: { color: theme.palette.blueGrey.dark4 as string, background: theme.palette.blueGrey.light4 as string },
};

export const StatusChip = styled(Chip,
    {
        shouldForwardProp: (prop) => prop !== 'status'
    }
)<
    {
        status: BannerStatus
    }
>(
    (
        {
            status
        }
    ) => (
        {
            height: '24px',
            fontSize: '13px',
            fontWeight: 400,
            lineHeight: '24px',
            '&&.MuiChip-root': {
                borderRadius: '12px',
                padding: '0px',
                color: STATUS_CHIP[status].color,
                background: STATUS_CHIP[status].background,
            },
            '& .MuiChip-label': {
                padding: '0 10px',
            },
        }
    )
);

// Where the banner fits (Primary, Secondary …), after its type: a dot, then the placement.
export const PlacementTag = styled('span')({
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    '&:before': {
        content: '""',
        width: '3px',
        height: '3px',
        borderRadius: '50%',
        background: theme.palette.athos.custom02,
    },
});

export const UsedInText = styled('span',
    {
        shouldForwardProp: (prop) => prop !== 'muted'
    }
)<
    {
        muted?: boolean
    }
>(
    (
        {
            muted
        }
    ) => (
        {
            cursor: muted ? 'default' : 'help',
            color: muted ? theme.palette.greyColor.dark : 'inherit',
            textDecoration: muted ? 'none' : `underline dotted ${theme.palette.athos.custom01}`,
            textUnderlineOffset: '3px',
        }
    )
);

export const UsedInList = styled('ul')({
    margin: '4px 0 0',
    paddingLeft: '16px',
    li: {
        lineHeight: '18px',
    }
});

export const DialogCampaignList = styled('span')({
    display: 'block',
    marginTop: '8px',
    '& > span': {
        display: 'list-item',
        marginLeft: '20px',
        lineHeight: '22px',
        listStyleType: 'disc',
    }
});

// "Always" (no dates) a step lighter than the other schedules; greyColor.dark still passes AA on white.
export const ScheduleAlways = styled('span')({
    color: theme.palette.greyColor.dark,
});

// "11/27/2026 - 12/27/2026" stays on one line.
export const ScheduleText = styled('span')({
    whiteSpace: 'nowrap',
});
