import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonSubmitButton from '@/components/ui/common/submit-button/Index';

export const Container = styled(Box)({
    width: '40%',
    display: 'flex',
    alignItems: 'center',
    padding: '108px 10px 0',
    justifyContent: 'center',
    '@media(max-height: 610px)': {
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
    margin: '36px 0 0',
    fontSize: '16px',
    fontWeight: '500',
    lineHeight: '22px',
    color: theme.palette.athos.main
});

export const SubTitle = styled(Box)({
    margin: '0 0 36px 0',
    fontSize: '12px',
    fontWeight: '400',
    lineHeight: '22px',
    color: theme.palette.athos.custom02
});

export const SubmitButton = styled(CommonSubmitButton)({
    width: '100%',
    fontWeight: '400',
    marginBottom: '8px',
    background: theme.palette.athos.main
});
