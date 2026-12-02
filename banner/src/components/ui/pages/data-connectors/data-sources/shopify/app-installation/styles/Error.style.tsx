import theme from '@/components/theme';
import { Box, styled } from '@mui/material';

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
    button: {
        marginTop: '48px'
    }
});
