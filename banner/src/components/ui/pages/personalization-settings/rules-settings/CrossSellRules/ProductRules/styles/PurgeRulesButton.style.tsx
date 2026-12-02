import theme from '@/components/theme';
import { styled } from '@mui/material';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';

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

export const StyledIconButton = styled(IconButton)({
    borderRadius: '4px',
    background: theme.palette.athos.custom07,
});
