import React from 'react';
import { SnackbarContent, SnackbarContentProps } from '@mui/material';

const SnackbarWithContent: React.FC<
    SnackbarContentProps
> = (
    {
        ...props
    }
) => <SnackbarContent {...props} />;

export default SnackbarWithContent;
