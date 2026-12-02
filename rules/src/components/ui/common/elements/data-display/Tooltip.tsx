import React from 'react';
import { TooltipProps } from '@mui/material';
import MuiTooltip from '@mui/material/Tooltip';

const Tooltip: React.FC<
    TooltipProps
> = (
    {
        children,
        ...props
    }
) => <MuiTooltip {...props}>{children}</MuiTooltip>;


export default Tooltip;
