import React from 'react';
import MuiTable, { TableProps } from '@mui/material/Table';

const Table: React.FC<
    TableProps
> = (
    {
        ...props
    }
) => <MuiTable {...props} />;

export default Table;
