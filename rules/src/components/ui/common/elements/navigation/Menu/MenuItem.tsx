import React from 'react';
import MuiMenuItem, { MenuItemProps } from '@mui/material/MenuItem';

const MenuItem: React.FC<
    MenuItemProps
> = (
    {
        children,
        ...props
    }) => <MuiMenuItem {...props}>{children}</MuiMenuItem>;

export default MenuItem;
