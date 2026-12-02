import theme from '@/components/theme';
import { alpha, Box, styled } from '@mui/material';
import SubmitButton from '@/components/ui/common/submit-button/Index';

export const Container = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    'svg': {
        height: '67px',
        width: '67px',
        color: theme.palette.red.dark2,
        marginBottom: '32px'
    },
    'p:first-of-type': {
        color: theme.palette.primary.main,
        textAlign: 'center',
        fontSize: '24px',
        fontWeight: 500,
        lineHeight: '32px',
        marginBottom: '10px'
    },

    'p:last-of-type': {
        color: theme.palette.athos.custom02,
        textAlign: 'center',
        fontSize: '16px',
        fontWeight: 500,
        lineHeight: '24px'
    },
    ' > div': {
        marginTop: '48px',
        display: 'flex',
        gap: '10px',
    }
});

export const ReplaceConnectionButton = styled(SubmitButton)({
    background: theme.palette.red.dark2,
    border: 'none',
    color: theme.palette.primary.contrastText,
    '&:hover': {
        border: 'none',
        color: theme.palette.primary.contrastText,
        background: alpha(theme.palette.red.dark2, 0.85)
    },
    'svg': {
        height: '20px',
        width: '20px'
    }
});
