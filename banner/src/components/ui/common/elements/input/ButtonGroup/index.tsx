import React from 'react';
import { ButtonGroupProps, ButtonGroup as MuiButtonGroup } from '@mui/material';

const ButtonGroup: React.FC<
    ButtonGroupProps
> = (
    {
        children,
        ...props

    }
) => {
        return (<MuiButtonGroup {...props}>
            {children}
        </MuiButtonGroup>);
    };

export default ButtonGroup;
