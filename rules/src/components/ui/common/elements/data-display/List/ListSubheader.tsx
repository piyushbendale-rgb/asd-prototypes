import React from 'react';
import { ListSubheaderProps, ListSubheader as MuiListSubheader } from '@mui/material';

const ListSubheader: React.FC<
    ListSubheaderProps
> = (
    {
        children,
        ...props
    }
) => <MuiListSubheader {...props}>{children}</MuiListSubheader>;

export default ListSubheader;
