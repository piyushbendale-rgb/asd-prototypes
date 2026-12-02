import React from 'react';
import { FormHelperText as MuiFormHelperText } from '@mui/material';
import { FormHelperTextProps } from '@mui/material/FormHelperText';

const FormHelperText: React.FC<
    FormHelperTextProps
> = (
    {
        children,
        ...props
    }
) => (
        <MuiFormHelperText {...props}>{children}</MuiFormHelperText>
    );

export default FormHelperText;
