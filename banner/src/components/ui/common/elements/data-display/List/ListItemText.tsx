import React from 'react';
import { ListItemTextProps, ListItemText as MuiListItemText } from '@mui/material';

const ListItemText: React.FC<
    ListItemTextProps
> = (
    {
        children,
        ...props
    }
) => <MuiListItemText {...props}>{children}</MuiListItemText>;

export default ListItemText;
