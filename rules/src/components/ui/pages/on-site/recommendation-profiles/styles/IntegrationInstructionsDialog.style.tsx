import theme from '@/components/theme';
import { styled } from '@mui/material';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const Dialog = styled(CommonDialog)({
    '& .MuiDialog-paper': {
        borderRadius: '0px',
        ': not(.MuiDialog-paperFullScreen)': {
            margin: '10px',
            width: '896px',
            height: '80vh',
            maxWidth: '896px',
            overflowX: 'hidden',
            maxHeight: '80vh'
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
        color: theme.palette.greyColor.dark3,
        borderBottom: `2px solid ${theme.palette.greyColor.light3}`,
    },
    '& .MuiDialogContent-root': {
        padding: '0px',
        display: 'flex',
        flexDirection: 'column'
    }
});
