import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const PageContentContainer = styled(Box)({
    width: '100%',
    padding: '0 24px'
});

export const Dialog = styled(CommonDialog)(({ theme }) => ({
    '& .MuiDialog-paper': {
        borderRadius: '0px',
        ':not(.MuiDialog-paperFullScreen)': {
            width: '384px',
            height: 'auto',
            margin: '10px',
            maxWidth: '384px',
            overflowX: 'hidden',
            maxHeight: 'calc(100% - 10px)',
        }
    },
    '& .MuiDialogTitle-root': {
        width: '600px',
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
}));
