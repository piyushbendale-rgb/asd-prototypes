import { styled } from '@mui/material';
import theme from '@/components/theme';
import OtpBG from '@/assets/images/otp-bg.png';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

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
        backgroundImage: `url(${OtpBG.src})`,
    },
});

export const TopNav = styled(Box)({
    gap: '24px',
    display: 'flex',
    zIndex: '9',
    padding: '50px 50px 0 50px',
    justifyContent: 'flex-start',
    a: {
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '22px',
        color: theme.palette.athos.custom02
    }
});

export const FormContainer = styled(Box)({
    top: '50%',
    zIndex: '9',
    left: '50%',
    width: '500px',
    display: 'flex',
    minHeight: '583px',
    background: '#fff',
    borderRadius: '4px',
    position: 'absolute',
    padding: '40px 8px 20px',
    justifyContent: 'center',
    transform: 'translate(-50%, -50%)',
    '& > div:nth-of-type(1)': {
        textAlign: 'center',
        width: '338px',
        '& > svg:nth-of-type(1)': {
            width: '64px',
            height: '64px',
            marginBottom: '24px',
            fill: '#1C71BF'
        },
        '& > p:nth-of-type(1)': {
            fontSize: '24px',
            fontWeight: '500',
            lineHeight: '32px',
            marginBottom: '24px',
            color: theme.palette.athos.main
        }
    },
});

export const Footer = styled(Box)({
    zIndex: '9',
    right: '20px',
    bottom: '30px',
    display: 'flex',
    fontSize: '12px',
    fontWeight: '400',
    lineHeight: '22px',
    paddingRight: '50px',
    position: 'absolute',
    justifyContent: 'flex-end',
    color: theme.palette.athos.custom02
});

export const Logo = styled(Box)({
    display: 'block',
    transform: 'scale(0.8)'
});

export const MailIDBlock = styled(Box)({
    marginBottom: '24px',
    '& > p': {
        fontSize: '16px',
        fontWeight: '500',
        lineHeight: '22px',
        color: theme.palette.athos.main,
    },
    '& > p:nth-of-type(2)': {
        fontWeight: '600'
    }
});

export const ResetSection = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    p: {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '22px',
        color: theme.palette.athos.main
    },
    button: {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '22px',
        color: '#1C71BF',
        '&:hover': {
            background: 'transparent'
        }
    }
});

export const ResetOtpInfo = styled(Typography)({
    fontSize: '12px',
    fontWeight: '400',
    lineHeight: '22px',
    color: theme.palette.athos.main
});

export const Wrapper = styled(Box)({
    position: 'relative'
});

export const VerifyNote = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'isError',
    }
)<
    {
        isError: boolean,
    }
>((
    {
        isError
    }
) => (
    {
        width: '100%',
        display: 'flex',
        marginBottom: '20px',
        alignItems: 'center',
        span: {
            width: '100%',
            height: '40px',
            padding: '8px',
            display: 'block',
            fontSize: '13px',
            fontWeight: '400',
            lineHeight: '20px',
            color: isError ? '#C62828' : '#33691E',
            background: isError ? 'rgba(211, 47, 47, 0.08)' : 'rgba(46, 125, 50, 0.08)'
        }
    }
));
