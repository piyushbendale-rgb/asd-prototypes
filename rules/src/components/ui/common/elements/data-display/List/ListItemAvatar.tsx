import React from 'react';
import { ListItemAvatarProps, ListItemAvatar as MuiListItemAvatar } from '@mui/material';

const ListItemAvatar: React.FC<
    ListItemAvatarProps
> = (
    {
        children,
        ...props
    }
) => <MuiListItemAvatar  {...props}>{children}</MuiListItemAvatar>;

export default ListItemAvatar;
