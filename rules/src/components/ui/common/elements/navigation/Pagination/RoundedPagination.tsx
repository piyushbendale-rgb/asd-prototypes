import React from 'react';
import { Pagination as MuiPagination, PaginationProps } from '@mui/material';

const RoundedPagination: React.FC<
    PaginationProps
> = (
    {
        ...props
    }
) => <MuiPagination {...props} shape="rounded" />;

export default RoundedPagination;
