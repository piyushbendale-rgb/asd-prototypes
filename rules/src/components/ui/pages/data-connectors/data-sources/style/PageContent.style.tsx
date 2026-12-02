import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const PageButtonContainer = styled(Box)({
    gap: '12px',
    flexShrink: 0,
    height: '68px',
    display: 'flex',
    margin: '0px 24px',
    alignItems: 'center',
    width: 'calc(100% - 48px)',
    justifyContent: 'flex-end',
    borderTop: `1px solid ${theme.palette.athos.custom08}`,
    button: {
        color: theme.palette.primary.contrastText,
        background: theme.palette.deepOrange.dark4,
        borderColor: theme.palette.deepOrange.dark4,
        '&:hover': {
            color: theme.palette.primary.contrastText,
            background: alpha(theme.palette.deepOrange.dark4, 0.85),
            borderColor: alpha(theme.palette.deepOrange.dark4, 0.85)
        }
    }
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
