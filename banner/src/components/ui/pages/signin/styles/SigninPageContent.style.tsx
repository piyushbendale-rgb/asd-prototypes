import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiButton from '@/components/ui/common/elements/input/Button/Index';
import CommonSubmitButton from '@/components/ui/common/submit-button/Index';

export const Container = styled(Box)({
    width: '40%',
    display: 'flex',
    alignItems: 'center',
    padding: '108px 10px 0',
    justifyContent: 'center',
    '@media(max-height: 700px)': {
        padding: '20px 5px 0'
    }
});

export const Content = styled(Box)({
    display: 'block',
    width: '338px',
});

export const Logo = styled(Box)({
    display: 'block',
    margin: '0 0 42px 0',
});

export const Title = styled(Box)({
    margin: '36px 0',
    fontSize: '16px',
    fontWeight: '500',
    lineHeight: '22px',
    color: theme.palette.athos.main
});

export const SubmitButton = styled(CommonSubmitButton)({
    width: '100%',
    fontWeight: '400',
    marginBottom: '8px',
    background: theme.palette.athos.main
});

export const ForgotLink = styled(Box)({
    a: {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '22px',
        display: 'inline-block',
        color: theme.palette.athos.custom03,
        '&:hover': {
            textDecoration: 'underLine'
        }
    }
});
export const ForgotPasswordSection = styled(Box)({
    margin: '20px 0 0 0',
    span: {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '22px',
        color: theme.palette.athos.main,
        a: {
            '&:hover': {
                textDecoration: 'underLine'
            },
            div: {
                display: 'inline'
            }
        }
    }
});

export const GoogleButton = styled(MuiButton)({
    width: '100%',
    fontWeight: '400',
    borderRadius: '4px',
    color: theme.palette.athos.main,
    background: theme.palette.primary.contrastText,
    border: '1px solid var(--Background-Layout-Stroke-Light, #E2ECF8)',
});
