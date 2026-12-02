import React from 'react';
import { Collapse as MuiCollapse } from '@mui/material';
import { CollapseProps } from '@mui/material/Collapse/Collapse';

const Collapse: React.FC<
    CollapseProps
> = (
    {
        children,
        ...props
    }
) => <MuiCollapse {...props}>{children}</MuiCollapse>;

export default Collapse;
