import React from 'react';
import MuiToolbar, { ToolbarProps } from '@mui/material/Toolbar';

const Toolbar: React.FC<
    ToolbarProps
> = (
    { children,
        ...props
    }
) => <MuiToolbar {...props}>{children}</MuiToolbar>;

export default Toolbar;
