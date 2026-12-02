import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const MarketingContainer = styled(Box)({
    width: '100%',
    marginTop: '15px'
});

export const InfoBanner = styled(Box)({
    fontSize: '14px',
    marginTop: '10px',
    fontWeight: '400',
    lineHeight: '16px',
    borderRadius: '4px',
    padding: '6px 13px',
    width: 'calc(100% - 50px)',
    color: theme.palette.primary.main,
    background: alpha(theme.palette.orange.dark3, 0.08),
    div: {
        display: ' inline'
    }
});

export const Dialog = styled(CommonDialog)({
    '& .MuiDialog-paper': {
        borderRadius: '0px',
        ': not(.MuiDialog-paperFullScreen)': {
            width: '100%',
            margin: '10px',
            height: '90vh',
            maxWidth: '95%',
            overflowX: 'hidden',
            maxHeight: 'calc(100% - 10px)'
        }
    },
    '& .MuiDialogTitle-root': {
        width: '100%',
        display: 'flex',
        fontSize: '20px',
        fontWeight: '500',
        lineHeight: '32px',
        padding: '24px 32px',
        alignItems: 'flex-start',
        color: theme.palette.greyColor.dark3,
        borderBottom: `1px solid ${theme.palette.greyColor.light3}`
    },
    '& .MuiDialogContent-root': {
        padding: '0px',
        '& form': {
            height: '100%',
            display: 'flex',
            flexDirection: 'column'
        }
    },
    '& .MuiDialog-container': {
        alignItems: 'center'
    }
});

export const LayoutPreviewButton = styled(Button)({
    '&&': {
        color: theme.palette.athos.custom03,
        '&& svg': {
            color: theme.palette.athos.custom03,
            fill: theme.palette.athos.custom03,
        }
    }
});
