import React from 'react';
import { FormControl, FormHelperText, InputLabel, SelectProps } from '@mui/material';

const StandardNativeSelect: React.FC<
    SelectProps
    & {
        helperText?: string
    }> = (
        {
            label,
            fullWidth,
            id,
            helperText,
        }) => {
        return (
            <FormControl fullWidth={fullWidth} >
                <InputLabel variant="standard" htmlFor={id}>
                    {label}
                </InputLabel>
                {helperText && <FormHelperText>{helperText}</FormHelperText>}
            </FormControl>
        );
    };

export default StandardNativeSelect;
