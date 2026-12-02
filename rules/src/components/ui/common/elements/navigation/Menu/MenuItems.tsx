import React from 'react';
import { MenuItemProps, MenuItem as MuiMenuItem } from '@mui/material';

const MenuItems: React.FC<
    MenuItemProps & {
        children: React.ReactNode;
    }
> = (
    {
        children,
        ...props
    }
) => {
        return (
            <MuiMenuItem {...props}>
                {children}
            </MuiMenuItem>
        );
    };

export default MenuItems;
