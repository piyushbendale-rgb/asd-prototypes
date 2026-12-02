import React from 'react';
import { MenuProps, Menu as MuiMenu } from '@mui/material';

const BasicMenu: React.FC<
    MenuProps & {
        children: React.ReactNode;
    }
> = (
    {
        children,
        ...props
    }
) => {
        return (
            <MuiMenu {...props}>
                {children}
            </MuiMenu>
        );
    };

export default BasicMenu;
