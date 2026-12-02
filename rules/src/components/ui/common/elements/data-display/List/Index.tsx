import React from 'react';
import { ListProps, List as MuiList } from '@mui/material';

const List: React.FC<
    ListProps
> = (
    {
        children,
        ...props
    }
) => <MuiList  {...props}>{children}</MuiList>;

export default List;
