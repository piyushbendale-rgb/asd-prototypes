import React from 'react';
import { CheckboxProps, FormControlLabel, Checkbox as MUiCheckbox } from '@mui/material';

const CheckboxWithLabel: React.FC<
    CheckboxProps &
    {
        className?: string
        label?: string
    }
> = (
    {
        label,
        className,
        ...props
    }
) => <FormControlLabel
            className={className}
            control={<MUiCheckbox {...props} />}
            label={label}
        />;

export default CheckboxWithLabel;
