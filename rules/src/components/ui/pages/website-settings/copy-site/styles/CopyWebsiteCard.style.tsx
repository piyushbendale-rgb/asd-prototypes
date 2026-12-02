import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const Dialog = styled(CommonDialog)({
    '& .MuiDialog-paper': {
        borderRadius: '0px',
        ': not(.MuiDialog-paperFullScreen)': {
            margin: '10px',
            height: 'auto',
            overflowX: 'hidden',
            width: '1980px',
            maxWidth: '1980px',
            maxHeight: 'calc(100% - 80px)',
            '@media(max-width: 1980px)': {
                width: 'calc(100% - 80px)',
                maxWidth: 'calc(100% - 80px)',
            },
        }
    },
    '& .MuiDialogTitle-root': {
        width: '100%',
        display: 'flex',
        fontSize: '20px',
        fontWeight: '500',
        lineHeight: '32px',
        alignItems: 'flex-start',
        padding: '24px 32px 10px 32px',
        color: theme.palette.primary.main,
    },
    '& .MuiDialogContent-root': {
        padding: '0px'
    }
});

export const Card = styled(Box)({
    width: '33%',
    borderRadius: '4px',
    padding: '8px 16px',
    border: `1px solid ${theme.palette.athos.custom08}`,
    'p:first-of-type': {
        fontWeight: 500,
        display: 'flex',
        fontSize: '14px',
        lineHeight: '150%',
        marginBottom: '4px',
        alignItems: 'center',
        justifyContent: 'space-between',
        color: theme.palette.primary.main,
        svg: {
            width: '20px',
            height: '20px',
            color: theme.palette.deepPurple.light
        }
    },
    'p:last-of-type': {
        fontWeight: 400,
        fontSize: '12px',
        lineHeight: '20px',
        color: theme.palette.athos.custom02,
    },
    'button': {
        paddingLeft: '0',
        color: theme.palette.athos.custom03
    }
});
