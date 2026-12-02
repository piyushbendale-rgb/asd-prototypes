import React from 'react';
import MuiPopper, { PopperProps } from '@mui/material/Popper';

const Popper: React.FC<
    PopperProps
> = (
    {
        children,
        ...props
    }
) => <MuiPopper {...props}>{children}</MuiPopper>;

export default Popper;
