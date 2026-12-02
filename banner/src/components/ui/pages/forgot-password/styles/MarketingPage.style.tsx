import { styled } from '@mui/material';
import theme from '@/components/theme';
import SignInBG from '@/assets/images/signin-bg.png';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    width: '60%',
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
        backgroundImage: `url(${SignInBG.src})`,
    },
});

export const TopNav = styled(Box)({
    gap: '24px',
    display: 'flex',
    zIndex: '9',
    padding: '50px 50px 0 0',
    justifyContent: 'flex-end',
    a: {
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '22px',
        color: theme.palette.athos.custom02
    }
});

export const Content = styled(Box)({
    maxWidth: '100%',
    display: 'flex',
    zIndex: '9',
    alignItems: 'center',
    justifyContent: 'center',
    height: 'calc(100vh - 150px)',
    div: {
        maxWidth: '582px',
        '@media(max-width: 1026px)': {
            maxWidth: '100%',
            padding: '0 20px',
            img: {
                height: '100%',
                width: '100%',
                maxWidth: '100%'
            }
        },
        'p:nth-of-type(1)': {
            fontSize: '16px',
            fontWeight: '500',
            lineHeight: '22px',
            marginBottom: '8px',
            color: theme.palette.athos.main
        },
        'p:nth-of-type(2)': {
            fontSize: '14px',
            fontWeight: '400',
            lineHeight: '22px',
            marginBottom: '30px',
            color: theme.palette.athos.custom02
        }
    },
});

export const Footer = styled(Box)({
    display: 'flex',
    zIndex: '9',
    fontSize: '12px',
    fontWeight: '400',
    lineHeight: '22px',
    paddingRight: '50px',
    justifyContent: 'flex-end',
    color: theme.palette.athos.custom02
});
