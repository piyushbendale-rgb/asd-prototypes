import theme from '@/components/theme';
import { styled } from '@mui/material';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    label: {
        fontSize: '12px',
        fontWeight: '500',
        lineHeight: '28px',
        color: theme.palette.athos.custom02
    }
});

export const FieldText = styled(Typography)({
    fontSize: '12px',
    color: theme.palette.greyColor.main
});
