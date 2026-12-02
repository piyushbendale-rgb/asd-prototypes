import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const PageButtonContainer = styled(Box)({
    flexShrink: 0,
    height: '68px',
    display: 'flex',
    margin: '0px 24px',
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: 'calc(100% - 48px)',
    borderTop: `1px solid ${theme.palette.athos.custom08}`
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

export const PageContainer = styled(Box)({
    width: '100%',
    '& > :first-of-type': {
        width: 'auto',
        margin: '0 24px',
        borderBottom: `1px solid ${theme.palette.athos.custom08}`
    }
});
