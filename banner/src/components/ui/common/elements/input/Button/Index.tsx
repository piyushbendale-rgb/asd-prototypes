import React from 'react';
import { ButtonProps, Button as MuiButton, } from '@mui/material';

const Button = React.forwardRef<
    HTMLButtonElement,
    ButtonProps &
    {
        target?: string
    }
>
    (
        (
            {
                children,
                ...props
            },
            ref
        ) => {
            return (
                <MuiButton ref={ref} {...props}>
                    {children}
                </MuiButton>
            );
        },
    );

Button.displayName = 'Button';

export default Button;
