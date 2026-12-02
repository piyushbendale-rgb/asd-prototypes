import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const Container = styled(Box)({
    margin: '12px 32px 0 32px',
    '& > p:nth-of-type(1)': {
        fontSize: '14px',
        fontWeight: 400,
        paddingBottom: '16px',
        color: theme.palette.athos.custom02
    },
});

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    '& label': {
        fontWeight: 400,
        fontSize: '12px',
        paddingBottom: '8px',
        color: theme.palette.athos.main
    },
    '&&& input': {
        fontSize: '14px'
    }
});

export const ErrorTypo = styled(Typography)({
    textAlign: 'end',
    fontSize: '12px',
    fontWeight: 400,
    margin: '0 32px 10px 0',
    color: theme.palette.red.dark2
});

