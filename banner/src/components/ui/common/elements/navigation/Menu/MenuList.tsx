import React from 'react';
import { MenuItem } from '@mui/material';
import MuiMenuList, { MenuListProps } from '@mui/material/MenuList';

const MenuList: React.FC<
    MenuListProps
    & {
        menuItems: any;
    }
> = (
    {
        menuItems,
        ...props
    }
) => {
        return (
            <MuiMenuList {...props}>
                {menuItems.map((
                    {
                        children,
                        key,
                        component: Component,
                        ...rest
                    }: any) => {
                    return Component
                        ? <Component key={key} {...rest} />
                        : <MenuItem key={key} {...rest}>{children}</MenuItem>;
                })}
            </MuiMenuList>
        );
    };

export default MenuList;
