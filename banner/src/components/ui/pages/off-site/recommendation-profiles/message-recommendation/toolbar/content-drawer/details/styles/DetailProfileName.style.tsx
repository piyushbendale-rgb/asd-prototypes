import theme from '@/components/theme';
import { styled } from '@mui/material';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const FieldText = styled(Typography)({
    fontSize: '12px',
    color: theme.palette.greyColor.main
});

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    label: {
        fontWeight: '400',
        fontSize: '12px',
        color: theme.palette.primary.main
    }
});
