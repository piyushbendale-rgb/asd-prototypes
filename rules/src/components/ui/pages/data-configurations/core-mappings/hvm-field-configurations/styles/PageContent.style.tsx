import theme from '@/components/theme';
import { styled, alpha } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const PageButtonContainer = styled(Box)({
    flexShrink: 0,
    height: 'auto',
    display: 'flex',
    margin: '10px 24px',
    alignItems: 'center',
    width: 'calc(100% - 48px)',
    justifyContent: 'space-between',
    '& > div': {
        '& > p:nth-of-type(1)': {
            width: '100%',
            fontSize: '16px',
            fontWeight: '500',
            lineHeight: '28px',
            color: theme.palette.primary.main
        },
        '& > p:nth-of-type(2)': {
            width: '100%',
            fontSize: '14px',
            fontWeight: '400',
            lineHeight: '22px',
            maxWidth: 'max-content',
            color: theme.palette.athos.custom02
        }
    },
});

export const Dialog = styled(CommonDialog)({
    '& .MuiDialog-paper': {
        borderRadius: '0px',
        ': not(.MuiDialog-paperFullScreen)': {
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

export const InfoBanner = styled(Box)({
    borderRadius: '4px',
    padding: '6px 13px',
    margin: '10px 24px',
    width: 'calc(100% - 50px)',
    background: alpha(theme.palette.orange.dark3, 0.08),
    p: {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '16px',
        color: theme.palette.primary.main,
        div: {
            display: ' inline'
        }
    },
});
