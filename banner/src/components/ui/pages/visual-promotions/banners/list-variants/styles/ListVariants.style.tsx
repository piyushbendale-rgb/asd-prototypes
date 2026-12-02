import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import { BannerStatus } from '@/models/Banner';
import Box from '@/components/ui/common/elements/layout/Box';

const focusRing = {
    outline: 'none',
    '&:focus-visible': {
        boxShadow: `0 0 0 2px ${alpha(theme.palette.athos.custom03 as string, 0.5)}`,
    },
};

// ---- Shared ------------------------------------------------------------------------------------------------

// The list area under the button bar, with the table's 24px side padding.
export const ListArea = styled(Box)({
    width: '100%',
    padding: '0 24px 24px',
});

export const Toolbar = styled(Box)({
    gap: '16px',
    display: 'flex',
    flexWrap: 'wrap',
    padding: '16px 0',
    alignItems: 'center',
    justifyContent: 'space-between',
});

// Same size and icon colour as the data table's search (data-table/styles muiSearchTextFieldProps).
export const SearchBox = styled(Box)({
    width: '519px',
    maxWidth: '100%',
    '& .MuiInputBase-root': {
        padding: '0 8px 0 12px',
    },
    '& .MuiSvgIcon-root': {
        width: '24px',
        height: '24px',
        color: theme.palette.blueGrey.light,
    },
});

export const NameButton = styled('button')({
    padding: 0,
    border: 0,
    minWidth: 0,
    fontSize: '14px',
    fontWeight: 500,
    lineHeight: '20px',
    cursor: 'pointer',
    textAlign: 'left',
    overflow: 'hidden',
    background: 'none',
    fontFamily: 'inherit',
    textOverflow: 'ellipsis',
    color: theme.palette.athos.custom03,
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    '&:hover': {
        textDecoration: 'underline',
    },
    ...focusRing,
});

// ---- Gallery -----------------------------------------------------------------------------------------------

export const SortControl = styled(Box)({
    gap: '8px',
    display: 'flex',
    alignItems: 'center',
    '& > label': {
        fontSize: '14px',
        color: theme.palette.athos.custom02,
    },
    '& .MuiInputBase-root': {
        minWidth: '160px',
    },
});

export const StatusTabs = styled(Box)({
    marginBottom: '16px',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
});

export const CardGrid = styled(Box)({
    gap: '16px',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(296px, 1fr))',
});

export const Card = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'active'
    }
)<{ active?: boolean }>(({ active }) => ({
    minWidth: 0,
    display: 'flex',
    overflow: 'hidden',
    borderRadius: '4px',
    flexDirection: 'column',
    background: theme.palette.common.white,
    border: `1px solid ${active ? theme.palette.athos.custom03 : theme.palette.athos.custom08}`,
}));

export const MediaButton = styled('button')({
    padding: 0,
    border: 0,
    display: 'block',
    cursor: 'pointer',
    background: 'none',
});

// 16:5, close to a desktop hero, so artwork reads at a glance.
export const Media = styled(Box)({
    width: '100%',
    display: 'flex',
    overflow: 'hidden',
    aspectRatio: '16 / 5',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    background: theme.palette.athos.custom04,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    // The whole artwork, letterboxed, so the banner is recognisable (cover cropped titles off).
    '& > img': {
        width: '100%',
        height: '100%',
        objectFit: 'contain',
    },
    iframe: {
        border: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
    },
});

export const MediaEmpty = styled(Box)({
    gap: '4px',
    display: 'flex',
    fontSize: '12px',
    alignItems: 'center',
    flexDirection: 'column',
    color: theme.palette.athos.custom02,
    svg: {
        width: '24px',
        height: '24px',
        color: theme.palette.athos.custom01,
    },
});

// Phone-shaped inset in the corner for a banner with its own mobile version.
export const MobileInset = styled(Box)({
    right: '8px',
    bottom: '8px',
    width: '28px',
    height: '48px',
    display: 'flex',
    overflow: 'hidden',
    borderRadius: '4px',
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    background: theme.palette.common.white,
    border: `2px solid ${theme.palette.common.white}`,
    outline: `1px solid ${theme.palette.athos.custom08}`,
    img: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    },
    svg: {
        width: '16px',
        height: '16px',
        color: theme.palette.athos.custom01,
    },
});

export const CardBody = styled(Box)({
    gap: '8px',
    flex: 1,
    display: 'flex',
    padding: '12px 12px 8px 16px',
    flexDirection: 'column',
});

export const CardTitleRow = styled(Box)({
    gap: '4px',
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    '& > button:first-of-type': {
        paddingTop: '6px',
    },
});

export const CardMeta = styled(Box)({
    gap: '6px',
    display: 'flex',
    flexWrap: 'wrap',
    fontSize: '12px',
    lineHeight: '18px',
    color: theme.palette.athos.custom02,
});

export const CardFooter = styled(Box)({
    display: 'flex',
    fontSize: '14px',
    alignItems: 'center',
    padding: '4px 12px 4px 16px',
    justifyContent: 'space-between',
    borderTop: `1px solid ${theme.palette.athos.custom08}`,
});

// ---- Schedule ----------------------------------------------------------------------------------------------

const SCHEDULE_COLUMNS = 'minmax(220px, 2.4fr) 150px minmax(260px, 4fr) 110px 132px 48px';

export const ScheduleGrid = styled(Box)({
    width: '100%',
    borderRadius: '4px',
    border: `1px solid ${theme.palette.athos.custom08}`,
});

export const ScheduleHead = styled(Box)({
    top: 0,
    zIndex: 2,
    gap: '16px',
    display: 'grid',
    height: '48px',
    fontSize: '14px',
    fontWeight: 500,
    padding: '0 16px',
    position: 'sticky',
    alignItems: 'center',
    gridTemplateColumns: SCHEDULE_COLUMNS,
    color: theme.palette.primary.main,
    background: theme.palette.common.white,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
});

export const TimelineAxis = styled(Box)({
    height: '100%',
    position: 'relative',
});

export const TimelineTick = styled('span')({
    top: '12px',
    bottom: '12px',
    lineHeight: '24px',
    fontSize: '12px',
    fontWeight: 400,
    whiteSpace: 'nowrap',
    position: 'absolute',
    paddingLeft: '4px',
    color: theme.palette.athos.custom02,
    borderLeft: `1px solid ${theme.palette.athos.custom08}`,
});

export const TimelineToday = styled('span')({
    bottom: '-1px',
    fontSize: '10px',
    fontWeight: 600,
    padding: '0 4px',
    lineHeight: '16px',
    borderRadius: '2px 2px 0 0',
    position: 'absolute',
    transform: 'translateX(-50%)',
    color: theme.palette.common.white,
    background: theme.palette.athos.custom03,
});

export const GroupHeader = styled(Box)({
    background: theme.palette.athos.custom04,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    '& > button': {
        gap: '6px',
        border: 0,
        width: '100%',
        height: '40px',
        display: 'flex',
        fontSize: '14px',
        fontWeight: 500,
        cursor: 'pointer',
        padding: '0 16px',
        alignItems: 'center',
        background: 'none',
        fontFamily: 'inherit',
        color: theme.palette.primary.main,
        ...focusRing,
        svg: {
            width: '20px',
            height: '20px',
        },
        '& > span:last-of-type': {
            fontWeight: 400,
            color: theme.palette.athos.custom02,
        },
    },
});

export const ScheduleRow = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'active'
    }
)<{ active?: boolean }>(({ active }) => ({
    gap: '16px',
    display: 'grid',
    minHeight: '60px',
    fontSize: '14px',
    padding: '8px 16px',
    alignItems: 'center',
    gridTemplateColumns: SCHEDULE_COLUMNS,
    background: active ? theme.palette.athos.custom04 : theme.palette.common.white,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    '&:last-of-type': {
        borderBottom: 0,
    },
}));

export const ScheduleName = styled(Box)({
    gap: '12px',
    minWidth: 0,
    display: 'flex',
    alignItems: 'center',
});

export const ScheduleNameText = styled(Box)({
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    '& > span': {
        fontSize: '12px',
        lineHeight: '18px',
        color: theme.palette.athos.custom02,
    },
});

// One row's lane on the timeline, with today's line running through it.
export const Track = styled(Box)({
    height: '24px',
    position: 'relative',
    borderRadius: '4px',
    background: theme.palette.greyColor.light5,
    '&::after': {
        top: '-8px',
        bottom: '-8px',
        width: '1px',
        content: '""',
        left: 'var(--today)',
        position: 'absolute',
        background: theme.palette.athos.custom03,
    },
});

const barColours: Record<BannerStatus, { background: string; border: string }> = {
    [BannerStatus.LIVE]: { background: theme.palette.athos.custom03 as string, border: theme.palette.athos.custom03 as string },
    [BannerStatus.SCHEDULED]: { background: theme.palette.blue.light4 as string, border: theme.palette.athos.custom03 as string },
    [BannerStatus.EXPIRED]: { background: theme.palette.greyColor.light2 as string, border: theme.palette.greyColor.light as string },
    [BannerStatus.OFF]: { background: theme.palette.greyColor.light4 as string, border: theme.palette.greyColor.light as string },
    [BannerStatus.DRAFT]: { background: theme.palette.greyColor.light4 as string, border: theme.palette.greyColor.light2 as string },
};

// The banner's dates on the timeline. Square, open ends mean it runs on past the window.
export const Bar = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'status' && prop !== 'openStart' && prop !== 'openEnd'
    }
)<{ status: BannerStatus; openStart: boolean; openEnd: boolean }>(({ status, openStart, openEnd }) => ({
    top: '4px',
    bottom: '4px',
    position: 'absolute',
    background: barColours[status].background,
    border: `1px solid ${barColours[status].border}`,
    borderStyle: status === BannerStatus.OFF ? 'dashed' : 'solid',
    borderRadius: `${openStart ? 0 : 4}px ${openEnd ? 0 : 4}px ${openEnd ? 0 : 4}px ${openStart ? 0 : 4}px`,
    ...(openStart ? { borderLeftWidth: 0 } : {}),
    ...(openEnd ? { borderRightWidth: 0 } : {}),
}));

export const BarNote = styled('span')({
    top: '50%',
    left: '8px',
    fontSize: '12px',
    position: 'absolute',
    transform: 'translateY(-50%)',
    color: theme.palette.athos.custom02,
});

// ---- Table + panel -----------------------------------------------------------------------------------------

export const SplitArea = styled(Box)({
    gap: '16px',
    width: '100%',
    display: 'flex',
    padding: '0 24px',
    alignItems: 'flex-start',
    '& > div:first-of-type': {
        flex: 1,
        minWidth: 0,
        '.MuiTableContainer-root': {
            maxHeight: 'calc(100vh - 368px)',
        },
        'tbody tr': {
            cursor: 'pointer',
        },
        // The selected row (its thumbnail button is pressed): tinted, with a bar on the left.
        'tbody tr:has([aria-pressed="true"]) td': {
            backgroundColor: `${theme.palette.athos.custom07} !important`,
        },
        'tbody tr:has([aria-pressed="true"]) td:first-of-type': {
            boxShadow: `inset 3px 0 0 ${theme.palette.athos.custom03}`,
        },
    },
});

export const ThumbButton = styled('button')({
    padding: 0,
    border: 0,
    cursor: 'pointer',
    borderRadius: '4px',
    background: 'none',
    ...focusRing,
});

export const DetailPanel = styled('aside')({
    top: '16px',
    flexShrink: 0,
    width: '384px',
    // Narrower on a 13-inch laptop so the table keeps room for names.
    [theme.breakpoints.down('laptoplg')]: {
        width: '312px',
    },
    marginTop: '84px',
    overflowY: 'auto',
    position: 'sticky',
    borderRadius: '4px',
    maxHeight: 'calc(100vh - 120px)',
    background: theme.palette.common.white,
    border: `1px solid ${theme.palette.athos.custom08}`,
});

export const PanelHead = styled(Box)({
    gap: '8px',
    display: 'flex',
    padding: '12px 12px 12px 16px',
    alignItems: 'flex-start',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    h2: {
        flex: 1,
        margin: 0,
        fontSize: '16px',
        fontWeight: 500,
        lineHeight: '24px',
        paddingTop: '4px',
        overflowWrap: 'anywhere',
        color: theme.palette.athos.main,
    },
});

export const PanelSection = styled(Box)({
    padding: '12px 16px',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    h3: {
        margin: '0 0 6px',
        fontSize: '12px',
        fontWeight: 500,
        lineHeight: '18px',
        color: theme.palette.athos.custom02,
    },
    p: {
        margin: 0,
        fontSize: '14px',
        lineHeight: '20px',
        color: theme.palette.primary.main,
    },
});

export const MapRow = styled(Box)({
    gap: '4px',
    height: '28px',
    display: 'flex',
    marginBottom: '4px',
});

export const MapTile = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'fits'
    }
)<{ fits: boolean }>(({ fits }) => ({
    gap: '4px',
    flex: 1,
    display: 'flex',
    fontSize: '12px',
    borderRadius: '4px',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: fits ? 500 : 400,
    color: fits ? theme.palette.primary.main : theme.palette.greyColor.dark,
    background: fits ? theme.palette.athos.custom07 : theme.palette.greyColor.light4,
    border: `1px solid ${fits ? theme.palette.athos.custom03 : 'transparent'}`,
    svg: {
        width: '14px',
        height: '14px',
    },
    span: {
        fontWeight: 400,
        color: theme.palette.athos.custom02,
    },
}));

export const CampaignList = styled('ul')({
    margin: 0,
    padding: 0,
    listStyle: 'none',
    li: {
        gap: '8px',
        display: 'flex',
        fontSize: '14px',
        lineHeight: '28px',
        justifyContent: 'space-between',
        color: theme.palette.primary.main,
        '& > span:first-of-type': {
            minWidth: 0,
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
        },
        '& > span:last-of-type': {
            flexShrink: 0,
            fontSize: '12px',
            color: theme.palette.athos.custom02,
        },
    },
});

export const PanelActions = styled(Box)({
    gap: '8px',
    bottom: 0,
    display: 'flex',
    padding: '12px 16px',
    position: 'sticky',
    justifyContent: 'flex-end',
    background: theme.palette.common.white,
});
