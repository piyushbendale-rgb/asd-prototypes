import React from 'react';
import { MenuItem, MenuProps, Menu as MuiMenu } from '@mui/material';

const Menu: React.FC<
    MenuProps
    &
    {
        menuItems: any;
    }
> = (
    {
        menuItems,
        ...props
    }
) => {
        return (
            <MuiMenu {...props}>
                {menuItems.map((
                    {
                        children,
                        key,
                        component: Component,
                        ...rest
                    }
                        : any) => {
                    return Component
                        ? <Component key={key} {...rest} />
                        : <MenuItem key={key} {...rest} disableRipple>{children}</MenuItem>;
                })}
            </MuiMenu>
        );
    };

export default Menu;
