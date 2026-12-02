import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import { BannerStatus } from '@/models/Banner';
import Box from '@/components/ui/common/elements/layout/Box';

// One colour per status, the same as the timeline bars: Live blue, Coming up light blue, Ended and Disabled grey.
const STATUS_MARK: Record<BannerStatus, string> = {
    [BannerStatus.LIVE]: theme.palette.athos.custom03 as string,
    [BannerStatus.SCHEDULED]: theme.palette.blue.light3 as string,
    [BannerStatus.EXPIRED]: theme.palette.greyColor.light as string,
    [BannerStatus.OFF]: theme.palette.greyColor.light as string,
    [BannerStatus.DRAFT]: theme.palette.greyColor.light2 as string,
};

// ---- Status groups -------------------------------------------------------------------------------------------

export const GroupSection = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'status'
    }
)<{ status: BannerStatus }>(({ status }) => ({
    marginBottom: '16px',
    '& > h2': {
        margin: '0 0 8px',
        fontSize: 'inherit',
        fontWeight: 'inherit',
    },
    // The square before the group name, in the status colour.
    '& > h2 button > span:first-of-type::before': {
        width: '10px',
        height: '10px',
        content: '""',
        borderRadius: '2px',
        marginRight: '8px',
        display: 'inline-block',
        background: STATUS_MARK[status],
    },
}));

export const GroupHeading = styled('button')({
    gap: '6px',
    border: 0,
    padding: '4px 8px 4px 0',
    display: 'flex',
    fontSize: '16px',
    fontWeight: 500,
    cursor: 'pointer',
    lineHeight: '28px',
    borderRadius: '4px',
    alignItems: 'center',
    background: 'none',
    fontFamily: 'inherit',
    color: theme.palette.athos.main,
    outline: 'none',
    '&:focus-visible': {
        boxShadow: `0 0 0 2px ${alpha(theme.palette.athos.custom03 as string, 0.5)}`,
    },
    svg: {
        width: '20px',
        height: '20px',
        color: theme.palette.athos.custom02,
    },
    '& > span:first-of-type': {
        display: 'inline-flex',
        alignItems: 'center',
    },
    '& > span:last-of-type': {
        fontSize: '14px',
        fontWeight: 400,
        color: theme.palette.athos.custom02,
    },
});

// ---- Grouped rows --------------------------------------------------------------------------------------------

const ROW_COLUMNS = '240px minmax(180px, 1.6fr) minmax(220px, 3fr) 110px 132px 48px';

export const RowsTable = styled(Box)({
    width: '100%',
    '& [id^="banner-group-"]': {
        overflow: 'hidden',
        borderRadius: '4px',
        border: `1px solid ${theme.palette.athos.custom08}`,
    },
});

export const RowsHead = styled(Box)({
    top: 0,
    zIndex: 2,
    gap: '16px',
    height: '48px',
    display: 'grid',
    fontSize: '14px',
    fontWeight: 500,
    padding: '0 12px',
    marginBottom: '8px',
    position: 'sticky',
    alignItems: 'center',
    gridTemplateColumns: ROW_COLUMNS,
    color: theme.palette.primary.main,
    background: theme.palette.common.white,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
});

export const TimelineHead = styled(Box)({
    height: '100%',
    position: 'relative',
});

export const Row = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'active'
    }
)<{ active?: boolean }>(({ active }) => ({
    gap: '16px',
    display: 'grid',
    fontSize: '14px',
    padding: '12px',
    alignItems: 'center',
    gridTemplateColumns: ROW_COLUMNS,
    background: active ? theme.palette.athos.custom04 : theme.palette.common.white,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    '&:last-of-type': {
        borderBottom: 0,
    },
}));

export const RowMedia = styled(Box)({
    width: '240px',
    overflow: 'hidden',
    borderRadius: '4px',
    border: `1px solid ${theme.palette.athos.custom08}`,
    '& > button': {
        width: '100%',
    },
    // BannerMedia's bottom rule is for cards.
    '& > button > div': {
        borderBottom: 0,
    },
});

export const RowName = styled(Box)({
    gap: '4px',
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    '& > span': {
        fontSize: '12px',
        lineHeight: '18px',
        color: theme.palette.athos.custom02,
    },
});

// ---- Status board --------------------------------------------------------------------------------------------

export const Board = styled(Box)({
    gap: '16px',
    display: 'grid',
    alignItems: 'start',
    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
});

export const BoardColumn = styled('section',
    {
        shouldForwardProp: (prop) => prop !== 'status'
    }
)<{ status: BannerStatus }>(({ status }) => ({
    gap: '12px',
    minWidth: 0,
    display: 'flex',
    padding: '0 8px 8px',
    borderRadius: '4px',
    flexDirection: 'column',
    background: theme.palette.athos.custom04,
    borderTop: `3px solid ${STATUS_MARK[status]}`,
}));

export const BoardColumnHead = styled('h2')({
    margin: 0,
    gap: '8px',
    display: 'flex',
    fontSize: '14px',
    fontWeight: 500,
    padding: '10px 4px 0',
    lineHeight: '22px',
    alignItems: 'baseline',
    color: theme.palette.athos.main,
    '& > span:last-of-type': {
        fontWeight: 400,
        color: theme.palette.athos.custom02,
    },
});

export const BoardEmpty = styled(Box)({
    fontSize: '12px',
    padding: '16px 8px',
    textAlign: 'center',
    borderRadius: '4px',
    color: theme.palette.athos.custom02,
    border: `1px dashed ${theme.palette.athos.custom08}`,
});
