import { styled, Box, FormControl as MuiFormControl } from '@mui/material';

export const FormControl = styled(MuiFormControl)({
    margin: 1,
    width: 300
});

export const ChipBox = styled(Box)({
    gap: 0.5,
    display: 'flex',
    flexWrap: 'wrap',
});
