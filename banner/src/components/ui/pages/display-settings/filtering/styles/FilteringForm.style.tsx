import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const FormControl = styled(MuiFormControl)(({ theme }) => ({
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
}));

export const DoubleFieldContainer = styled(Box)({
    gap: '24px',
    display: 'flex',
    alignItems: 'center'
});
