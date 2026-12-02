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
        color: theme.palette.primary.main
    }
});

export const SubmitButton = styled(CommonSubmitButton)({
    width: '100%',
    fontWeight: '400',
    marginBottom: '8px'
});

export const FormSuccessAndError = styled(Box)({
    width: '100%',
    height: 'auto',
    margin: '8px 0',
    display: 'flex',
    alignItems: 'center',
    div: {
        gap: '6px',
        display: 'flex',
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '20px',
        alignItems: 'flex-start',
        color: theme.palette.athos.custom02,
        svg: {
            width: '18px',
            height: '18px',
            fill: theme.palette.lightGreen.dark3
        },
    },
    span: {
        display: 'block',
        fontSize: '13px',
        fontWeight: '400',
        lineHeight: '20px',
        color: theme.palette.red.dark2
    }
});

export const BackButton = styled(Box)({
    display: 'flex',
    a: {
        width: 'auto',
        margin: '0 auto',
        marginTop: '8px',
        fontWeight: '400',
        borderRadius: '4px',
        color: theme.palette.athos.main,
        background: theme.palette.primary.contrastText,
        '&:hover,&:focus': {
            background: 'transparent',
            textDecoration: 'underline',
            color: theme.palette.athos.custom03
        }
    }
});
