import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiActionDialog from '@/components/ui/common/action-dialog/styles/Index.style';

export const Container = styled(Box)({
    display: 'flex',
    margin: '16px 0px',
    justifyContent: 'space-between',
    gap: '15px',
    '> div': {
        'p:last-of-type': {
            padding: '9.5px 0px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            'svg': {
                height: '16px',
                width: '16px',
                color: theme.palette.orange.main
            }
        }
    }
});

export const Dialog = styled(MuiActionDialog)({
    '&& .MuiPaper-root': {
        width: '450px',
    },
    '& .MuiDialogActions-root': {
        padding: '30px 35px',
        'button:last-of-type:not(:disabled)': {
            color: theme.palette.red.contrastText,
            background: theme.palette.red.dark2,
            '&:hover': {
                background: theme.palette.red.dark4,
                color: theme.palette.red.contrastText,
            },
        },
    }
});
