import React from 'react';
import { Box as MuiBox, BoxProps as MuiBoxProps } from '@mui/material';

const Box = React.forwardRef<
    HTMLDivElement | null,
    MuiBoxProps
>(
    (
        {
            children,
            ...props
        }, ref
    ) => <MuiBox ref={ref} {...props}>{children}</MuiBox>
);

Box.displayName = 'Box';

export default Box;
