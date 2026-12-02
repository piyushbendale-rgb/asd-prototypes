import React from 'react';
import { TabOwnProps, Tab as MuiTab } from '@mui/material';
const Tab: React.FC<
    TabOwnProps &
    {
        onClick?: any,
        component?: string;
    }
> = (
    {
        ...props
    }
) => <MuiTab {...props} />;

export default Tab;
