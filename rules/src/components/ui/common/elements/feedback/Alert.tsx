import React from 'react';
import { AlertProps } from '@mui/material/Alert/Alert';
import { AlertTitle, Alert as MUiAlert } from '@mui/material';

const Alert: React.FC<
    AlertProps
    &
    {
        text?: string
    }
> = (
    {
        severity,
        text,
        title,
        ...props
    }
) => {
        return (
            <MUiAlert severity={severity} {...props} data-automationtestid='alert'>
                {title && <AlertTitle>{title}</AlertTitle>}
                {text}
            </MUiAlert>
        );
    };

export default Alert;
