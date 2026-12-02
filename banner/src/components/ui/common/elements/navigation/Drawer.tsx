import React from 'react';
import MuiDrawer, { DrawerProps } from '@mui/material/Drawer';

const Drawer: React.FC<
    DrawerProps
> = (
    {
        children,
        ...props
    }
) => <MuiDrawer {...props}> {children} </MuiDrawer>;

export default Drawer;
