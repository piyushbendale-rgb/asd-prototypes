import React from 'react';
import { ListItemButtonProps, ListItemButton as MuiListItemButton } from '@mui/material';

const ListItemButton: React.FC<
    ListItemButtonProps
    &
    {
        to?: string

    }
> = (
    {
        children,
        ...props
    }
) => <MuiListItemButton {...props}>{children}</MuiListItemButton>;

export default ListItemButton;
