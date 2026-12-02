import { Grid, GridProps } from '@mui/material';
import React, { ReactNode } from 'react';

const PageContentLayout: React.FC<
    {
        children: ReactNode
    }
    &
    GridProps
> = (
    {
        children
    }
) => {
        return (
            <Grid
                container
                spacing={1}
                sx={{ width: '100%', m: 0 }}
                data-automationtestid='page-content-layout'
                >
                {children}
            </Grid>
        );
    };

export default PageContentLayout;
