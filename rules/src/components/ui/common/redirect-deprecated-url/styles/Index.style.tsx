import { styled } from '@mui/material';
import theme from '@/components/theme';
import NotFoundBG from '@/assets/images/not-found-bg.jpg';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    width: '100%',
    display: 'flex',
    minHeight: 'calc(100vh -  68px)',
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
    maxWidth: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    height: 'calc(100vh -  68px)',
    div: {
        textAlign: 'center',
        'p:nth-of-type(1)': {
            fontSize: '40px',
            fontWeight: '500',
            lineHeight: '46px',
            color: theme.palette.athos.main
        },
        'p:nth-of-type(2)': {
            margin: '16px 0',
            fontSize: '18px',
            fontWeight: '500',
            lineHeight: '20px',
            color: theme.palette.athos.main
        }
    },
});
