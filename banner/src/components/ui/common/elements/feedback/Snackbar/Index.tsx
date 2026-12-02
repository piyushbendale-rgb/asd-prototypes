import React from 'react';
import { SnackbarProps, Snackbar as MuiSnackbar } from '@mui/material';

const Snackbar: React.FC<
    SnackbarProps
> = (
    {
        ...props
    }
) => <MuiSnackbar {...props} data-automationtestid='snackbar'/>;

export default Snackbar;
