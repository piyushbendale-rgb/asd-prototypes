
import theme from '@/components/theme';
import { styled } from '@mui/material';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    position: 'relative',
    padding: '24px 32px',
    '@media (max-height: 670px)': {
        padding: '24px 32px',
    },
    '& label': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        marginBottom: '8px',
        color: theme.palette.primary.main,
    }
});
