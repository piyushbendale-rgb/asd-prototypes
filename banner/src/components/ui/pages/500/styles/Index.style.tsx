import { styled } from '@mui/material';
import theme from '@/components/theme';
import NotFoundBG from '@/assets/images/not-found-bg.jpg';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    width: '100%',
    display: 'flex',
    minHeight: '100vh',
    position: 'relative',
    overflow: 'hidden',
    flexDirection: 'column',
    background: 'linear-gradient(180deg, #F2F5FC 0%, #D2DEEB 100%)',
    '&::before': {
        top: '0',
        left: '0',
        zIndex: '1',
        content: '""',
        width: '100%',
        height: '100%',
        position: 'absolute',
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundImage: `url(${NotFoundBG.src})`
    },
});

export const Content = styled(Box)({
    zIndex: '9',
    display: 'flex',
    height: '100vh',
    maxWidth: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    div: {
        textAlign: 'center',
        'p:nth-of-type(1)': {
            fontSize: '96px',
            fontWeight: '500',
            lineHeight: '96px',
            color: theme.palette.athos.main
        },
        'p:nth-of-type(2)': {
            margin: '16px 0',
            fontSize: '24px',
            fontWeight: '500',
            lineHeight: '32px',
            color: theme.palette.athos.main
        },
        'p:nth-of-type(3)': {
            fontSize: '14px',
            fontWeight: '400',
            lineHeight: '22px',
            marginBottom: '30px',
            color: theme.palette.athos.custom02
        },
        a: {
            fontSize: '14px',
            fontWeight: '400',
            lineHeight: '22px',
            marginBottom: '30px',
            color: theme.palette.athos.custom03
        }
    },
});
