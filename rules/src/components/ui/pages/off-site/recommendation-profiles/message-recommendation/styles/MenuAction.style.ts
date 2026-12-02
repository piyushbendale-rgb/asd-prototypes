import { styled } from '@mui/material';
import theme from '@/components/theme';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const IntegrationInstructionsDialog = styled(CommonDialog)({
    '& .MuiDialog-paper': {
        borderRadius: '0px',
        ': not(.MuiDialog-paperFullScreen)': {
            margin: '10px',
            width: '896px',
            height: 'auto',
            maxWidth: '896px',
            minHeight: '600px',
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
        color: theme.palette.greyColor.dark3,
        borderBottom: `2px solid ${theme.palette.greyColor.light3}`,
    },
    '& .MuiDialogContent-root': {
        padding: '0px'
    }
});
