import React from 'react';
import { Popover as MuiPopover, PopoverProps, Paper } from '@mui/material';

const Popover: React.FC<
    PopoverProps
> = (
    {
        children,
        ...props
    }
) => {
        return (
            <MuiPopover {...props}>
                <Paper>
                    {children}
                </Paper>
            </MuiPopover>
        );
    };

export default Popover;
