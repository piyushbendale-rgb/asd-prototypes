import React from 'react';
import { ListItemProps, ListItem as MuiListItem } from '@mui/material';

const ListItem: React.FC<
    ListItemProps
> = (
    {
        children,
        ...props
    }
) => <MuiListItem {...props}>{children}</MuiListItem>;

export default ListItem;
