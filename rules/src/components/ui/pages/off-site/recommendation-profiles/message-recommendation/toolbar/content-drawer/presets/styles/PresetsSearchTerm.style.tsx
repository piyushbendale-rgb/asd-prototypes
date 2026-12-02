import theme from '@/components/theme';
import { styled } from '@mui/material';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    '& .MuiFormHelperText-root': {
        minHeight: 'auto'
    },
    label: {
        fontSize: '12px',
        fontWeight: '500',
        lineHeight: '28px',
        color: theme.palette.athos.custom02
    }
});
