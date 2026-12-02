import React from 'react';
import { RadioGroupProps, RadioGroup as MuiRadioGroup } from '@mui/material';

const RadioGroup: React.FC<
    RadioGroupProps
> = (
    {
        children,
        ...props

    }
) => {
        return (<MuiRadioGroup {...props}>
            {children}
        </MuiRadioGroup>);
    };

export default RadioGroup;
