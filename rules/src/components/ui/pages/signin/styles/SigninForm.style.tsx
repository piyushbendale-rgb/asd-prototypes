import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonSubmitButton from '@/components/ui/common/submit-button/Index';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    marginBottom: '8px',
    position: 'relative',
    '& label': {
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '16px',
        marginBottom: '6px',
        color: theme.palette.primary.main,
    }
});

export const SubmitButton = styled(CommonSubmitButton)({
    width: '100%',
    fontWeight: '400',
    marginBottom: '8px'
});

export const FormError = styled(Box)({
    width: '100%',
    height: '60px',
    margin: '8px 0',
    display: 'flex',
    alignItems: 'center',
    span: {
        display: 'block',
        fontSize: '13px',
        fontWeight: '400',
        lineHeight: '20px',
        color: theme.palette.red.dark2
    }
});
