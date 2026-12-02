import { FormControl as MuiFormControl, styled } from '@mui/material';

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
