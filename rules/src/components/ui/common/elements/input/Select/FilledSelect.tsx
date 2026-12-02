import React from 'react';
import { FormControl, FormHelperText, InputLabel, SelectProps, Select } from '@mui/material';

const FilledSelect: React.FC<
    SelectProps
    & {
        helperText?: string
    }> = (
        {
            label,
            fullWidth,
            children,
            id,
            labelId,
            helperText,
            ...props
        }
    ) => {
        return (
            <FormControl variant="filled" fullWidth={fullWidth}>
                <InputLabel id={labelId}>{label}</InputLabel>
                <Select id={id} labelId={labelId} {...props}>
                    {children}
                </Select>
                {helperText && <FormHelperText>{helperText}</FormHelperText>} {/* Render helper text if provided */}
            </FormControl>
        );
    };

export default FilledSelect;
