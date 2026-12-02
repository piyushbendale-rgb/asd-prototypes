import theme from '@/components/theme';
import { Box, styled } from '@mui/material';

export const Container = styled(Box)({
    display: 'flex',
    minHeight: '270px',
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'center',
    'svg': {
        height: '67px',
        width: '67px',
        alignSelf: 'center',
        marginBottom: '32px',
        color: theme.palette.athos.custom03
    },
    'p:first-of-type': {
        textAlign: 'center',
        fontSize: '24px',
        fontWeight: 500,
        lineHeight: '32px',
        marginBottom: '10px',
        color: theme.palette.primary.main
    },

    'p:last-of-type': {
        color: theme.palette.athos.custom02,
        textAlign: 'center',
        fontSize: '16px',
        fontWeight: 500,
        lineHeight: '24px'
    }
});
