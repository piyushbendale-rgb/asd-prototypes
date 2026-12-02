import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonList from '@/components/ui/common/elements/data-display/List/Index';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const List = styled(CommonList)({
    width: '100%'
});

export const CampaignTabContent = styled(Box)({
    display: 'flex',
    minHeight: '79px',
    padding: '16px 24px 5px',
    justifyContent: 'space-between'
});

export const CampaignTabActions = styled(Box)({
    gap: '8px',
    height: 'auto',
    display: 'flex',
    padding: '6px 0',
    minWidth: '347px',
    alignItems: 'center',
    justifyContent: 'flex-end',
});

export const CampaignTabButtonGroup = styled(Box)({
    gap: '8px',
    display: 'flex',
    '&. MuiButton-root': {
        height: '40px'
    }
});

export const TitleSubtitleWrapper = styled(Box)({
    padding: '0 15px 0 0',
    '& > p:nth-of-type(1)': {
        width: '100%',
        fontSize: '14px',
        fontWeight: '600',
        lineHeight: '22px',
        marginBottom: '4px',
        color: theme.palette.primary.main,
    },
    '& > p:nth-of-type(2)': {
        width: '100%',
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '20px',
        color: theme.palette.athos.custom02
    }
});

export const Dialog = styled(CommonDialog)({
    '& .MuiDialog-paper': {
        borderRadius: '0px',
        ':not(.MuiDialog-paperFullScreen)': {
            margin: '10px',
            width: '896px',
            height: 'auto',
            maxWidth: '896px',
            overflowX: 'hidden',
            maxHeight: 'calc(100% - 10px)'
        }
    },
    '& .MuiDialogTitle-root': {
        width: '896px',
        display: 'flex',
        fontSize: '20px',
        fontWeight: '500',
        lineHeight: '32px',
        padding: '24px 32px',
        alignItems: 'flex-start',
        color: theme.palette.primary.main,
        borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    },
    '& .MuiDialogContent-root': {
        padding: '0px'
    }
});
