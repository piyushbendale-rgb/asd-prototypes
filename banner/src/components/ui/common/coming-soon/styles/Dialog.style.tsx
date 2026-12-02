import theme from '@/components/theme';
import { Dialog as MuiDialog, DialogTitle as MuiDialogTitle, DialogContent as MuiDialogContent, DialogActions as MuiDialogActions, styled } from '@mui/material';

export const Dialog = styled(MuiDialog)({
    '& .MuiPaper-root': {
        width: '379px',
        border: '1px solid ' + theme.palette.greyColor.light3,
        background: 'linear-gradient(180deg, #F8F9FF 0%, #FFF 100%)',
        boxShadow: '0px 3px 10px 0px rgba(0, 0, 0, 0.10)',
    },
});

export const DialogTitle = styled(MuiDialogTitle)({
    color: theme.palette.greyColor.dark3,
    fontSize: '16px',
    fontStyle: 'normal',
    fontWeight: 700,
    lineHeight: '28px',
});

export const DialogContent = styled(MuiDialogContent)({
    backgroundColor: 'inherit',
    padding: '8px 24px',
    svg: {
        display: 'flex',
        margin: '0 auto',
    },
    'p:first-of-type': {
        color: theme.palette.greyColor.dark3,
        padding: '16px 0px 8px 0px',
        fontSize: '16px',
        fontStyle: 'normal',
        fontWeight: 700,
        lineHeight: '28px',
    },
    'p:last-of-type': {
        fontWeight: 400,
        fontSize: '14px',
        lineHeight: '20px',
        padding: '0px 0px 16px 0px',
        color: theme.palette.greyColor.dark3,
    },
});

export const DialogActions = styled(MuiDialogActions)({
    padding: '24px'
});

