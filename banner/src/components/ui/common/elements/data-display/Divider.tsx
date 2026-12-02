import React from 'react';
import MuiDivider, { DividerProps } from '@mui/material/Divider';

const Divider: React.FC<
    DividerProps
> = (
    {
        children,
        ...props
    }
) => <MuiDivider {...props}>{children}</MuiDivider>;

export default Divider;
