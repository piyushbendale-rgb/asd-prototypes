import React, { ElementType } from 'react';
import { Tabs as MuiTabs, TabsProps } from '@mui/material';

const Tabs: React.FC<
    TabsProps &
    {
        component?: ElementType<any>,
        children: React.ReactNode;
    }
> = (
    {
        children,
        ...props
    }
) => <MuiTabs {...props}>{children}</MuiTabs>;

export default Tabs;
