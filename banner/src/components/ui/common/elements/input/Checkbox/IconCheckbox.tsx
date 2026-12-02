import React from 'react';
import { CheckboxProps, Checkbox } from '@mui/material';

const IconCheckbox: React.FC<
    CheckboxProps &
    {
        className?: string
    }
> = (
    {
        className,
        ...props
    }
) => <Checkbox className={className} {...props} />;

export default IconCheckbox;
