import theme from '@/components/theme';
import { styled } from '@mui/material';
import { BannerStatus } from '@/models/Banner';
import Box from '@/components/ui/common/elements/layout/Box';

// Same status colours as round 2's group marks.
const STATUS_MARK: Record<BannerStatus, string> = {
    [BannerStatus.LIVE]: theme.palette.athos.custom03 as string,
    [BannerStatus.SCHEDULED]: theme.palette.blue.light3 as string,
    [BannerStatus.EXPIRED]: theme.palette.greyColor.light as string,
    [BannerStatus.OFF]: theme.palette.greyColor.light as string,
    [BannerStatus.DRAFT]: theme.palette.greyColor.light2 as string,
};

// ---- Banner cell --------------------------------------------------------------------------------------------

export const PreviewCell = styled(Box)({
    gap: '12px',
    minWidth: 0,
    display: 'flex',
    padding: '6px 0',
    alignItems: 'center',
});

// The desktop preview at a fixed width (16:5, as BannerMedia draws it): 160px, or 320px for "Large previews".
export const TablePreview = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'large'
    }
)<{ large?: boolean }>(({ large }) => ({
    flexShrink: 0,
    overflow: 'hidden',
    borderRadius: '4px',
    width: large ? '320px' : '160px',
    border: `1px solid ${theme.palette.athos.custom08}`,
    '& > button': {
        width: '100%',
    },
    '& > button > div': {
        borderBottom: 0,
    },
}));

// The mobile version, phone-shaped, beside the large desktop preview. "Same as desktop" when there isn't one.
export const MobileFrame = styled(Box)({
    flexShrink: 0,
    width: '56px',
    height: '100px',
    display: 'flex',
    overflow: 'hidden',
    fontSize: '10px',
    padding: '4px',
    lineHeight: '14px',
    borderRadius: '6px',
    textAlign: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.palette.athos.custom02,
    background: theme.palette.athos.custom04,
    border: `3px solid ${theme.palette.athos.custom08}`,
    img: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    },
});

export const PreviewName = styled(Box)({
    gap: '2px',
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    '& > div:first-of-type': {
        width: 'auto',
        minWidth: 0,
    },
    '& button': {
        textAlign: 'left',
        lineHeight: '20px',
    },
    '& > span': {
        gap: '4px',
        display: 'flex',
        fontSize: '12px',
        alignItems: 'center',
        color: theme.palette.athos.custom02,
        svg: {
            width: '14px',
            height: '14px',
            color: theme.palette.athos.custom01,
        },
    },
});

// ---- Grouped tables -----------------------------------------------------------------------------------------

export const GroupTableBox = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'large'
    }
)<{ large?: boolean }>({
    width: '100%',
    marginBottom: '8px',
});

// ---- One table, group rows ----------------------------------------------------------------------------------

// Same frame as the Current table (BannersList.style Grid), with the group header rows tinted.
export const OneTableBox = styled(Box)({
    width: '100%',
    padding: '0 24px',
    '.MuiTableContainer-root': {
        maxHeight: 'calc(100vh - 368px)',
    },
    // The expand column is 48px: a group's name and count run across its (empty) row instead of wrapping.
    'tbody td:first-of-type': {
        zIndex: 1,
        overflow: 'visible !important',
        whiteSpace: 'nowrap !important',
        position: 'relative',
    },
    'tbody td:first-of-type > div > span:first-of-type': {
        fontSize: '14px',
        fontWeight: 500,
        color: theme.palette.athos.main,
    },
});

export const GroupRowLabel = styled('span',
    {
        shouldForwardProp: (prop) => prop !== 'status'
    }
)<{ status: BannerStatus }>(({ status }) => ({
    gap: '8px',
    display: 'inline-flex',
    fontSize: '14px',
    fontWeight: 500,
    whiteSpace: 'nowrap',
    alignItems: 'center',
    color: theme.palette.athos.main,
    '&::before': {
        width: '10px',
        height: '10px',
        content: '""',
        borderRadius: '2px',
        background: STATUS_MARK[status],
    },
    '& > span:last-of-type': {
        fontWeight: 400,
        color: theme.palette.athos.custom02,
    },
}));
