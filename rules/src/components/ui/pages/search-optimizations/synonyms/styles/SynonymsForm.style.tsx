import theme from '@/components/theme';
import { styled } from '@mui/material';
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
    },
    '@media (max-height: 730px)': {
        textarea: {
            height: '80px !important'
        }
    }
});

export const FormSwitch = styled(Box)({
    padding: '16px 24px 0 24px',
    '& > p:nth-of-type(1)': {
        fontSize: '16px',
        fontWeight: '500',
        lineHeight: '28px',
        marginBottom: '8px',
        color: theme.palette.primary.main,
    },
    '& > div:nth-of-type(1)': {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    svg:{
        color: theme.palette.athos.custom03
    }
});
