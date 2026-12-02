import React from 'react';
import { FormControl as MuiFormControl } from '@mui/material';
import { FormControlProps } from '@mui/material/FormControl';

const FormControl: React.FC<
    FormControlProps
> = (
    {
        children,
        ...props
    }
) => (
        <MuiFormControl {...props}>{children}</MuiFormControl>
    );

export default FormControl;
