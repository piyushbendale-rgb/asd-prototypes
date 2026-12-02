import React from 'react';
import { ListItemIconProps, ListItemIcon as MuiListItemIcon } from '@mui/material';

const ListItemIcon: React.FC<
    ListItemIconProps
> = (
    {
        children,
        ...props
    }
) => <MuiListItemIcon {...props}>{children}</MuiListItemIcon>;

export default ListItemIcon;
