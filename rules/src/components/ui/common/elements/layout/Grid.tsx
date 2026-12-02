import React from 'react';
import { Grid as MuiGrid } from '@mui/material';
import { GridProps } from '@mui/material/Grid';

const Grid: React.FC<
    GridProps
> = (
    {
        children,
        ...props
    }
) => (
        <MuiGrid {...props}>{children}</MuiGrid>
    );

export default Grid;
