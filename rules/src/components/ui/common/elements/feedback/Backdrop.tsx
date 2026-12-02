import React from 'react';
import { BackdropProps, Backdrop as MuiBackdrop } from '@mui/material';

const Backdrop: React.FC<
    BackdropProps
> = (
    {
        children,
        ...props
    }
) => {
        return (
            <MuiBackdrop  {...props}>
                {children}
            </MuiBackdrop>
        );
    };

export default Backdrop;
