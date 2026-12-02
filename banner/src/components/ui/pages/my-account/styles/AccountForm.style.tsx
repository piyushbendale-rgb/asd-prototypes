import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    marginBottom: '8px',
    position: 'relative',
    '& label': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        marginBottom: '8px',
        color: theme.palette.primary.main,
    }
});

export const Container = styled(Box)({
    width: '100%',
    minHeight: 'calc(100vh - 176px)',
    background: theme.palette.dev.custom05
});

export const FormBox = styled(Box)({
    margin: '24px',
    padding: '24px',
    display: 'block',
    borderRadius: '4px',
    width: 'calc(100% - 48px)',
    background: theme.palette.primary.contrastText
});

export const FlexBox = styled(Box)({
    gap: '16px',
    display: 'flex'
});

export const FormContainer = styled(Box)({
    width: '670px'
});

export const Billing = styled(Box)({
    padding: '8px',
    borderRadius: '4px',
    border: `1px solid ${theme.palette.athos.custom08}`,
    'p:nth-of-type(1)': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        color: theme.palette.athos.main
    },
    'p:nth-of-type(2)': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '22px',
        marginBottom: '10px',
        color: theme.palette.athos.custom02
    }
});
