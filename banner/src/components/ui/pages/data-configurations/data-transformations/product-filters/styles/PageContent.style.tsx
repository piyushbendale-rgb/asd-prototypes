import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const TabContentBox = styled(Box)({
    width: '100%',
    display: 'flex',
    padding: '16px 24px 5px',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    '& > div:nth-of-type(1)': {
        padding: '0 10px 12px 0',
        '& > :first-of-type': {
            width: '100%',
            fontSize: '16px',
            fontWeight: '500',
            lineHeight: '28px',
            color: theme.palette.primary.main,
        },
        '& > :nth-of-type(2)': {
            width: '100%',
            fontSize: '14px',
            fontWeight: '400',
            lineHeight: '22px',
            color: theme.palette.athos.custom02
        }
    },
    button: {
        minWidth: '210px',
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
            width: '95%',
            height: 'auto',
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
        color: theme.palette.primary.main,
        borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    },
    '& .MuiDialogContent-root': {
        padding: '0px'
    }
});
