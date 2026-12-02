import React from 'react';
import { PaginationItem as MuiPaginationItem, PaginationItemProps } from '@mui/material';

const PaginationItem: React.FC<
    PaginationItemProps
    &
    {
        to?: string
    }
> = (
    {
        ...props
    }
) => <MuiPaginationItem {...props} />;


export default PaginationItem;
