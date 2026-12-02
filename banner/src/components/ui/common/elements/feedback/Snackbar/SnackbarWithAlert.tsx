import React from 'react';
import { Alert, AlertProps, SnackbarProps, Snackbar as MuiSnackbar } from '@mui/material';

type SnackbarWithAlertProps = {
    snackbarProps: SnackbarProps;
    alertProps: AlertProps;
};

const SnackbarWithAlert: React.FC<
    SnackbarWithAlertProps
> = (
    {
        snackbarProps,
        alertProps: {
            children,
            ...alert
        },
    }
) => {
        return (
                <MuiSnackbar {...snackbarProps} data-automationtestid={`snackbar-${alert.severity}`} >
                <Alert
                    {...alert}
                >
                    {children}
                </Alert>
            </MuiSnackbar>
        );
    };

export default SnackbarWithAlert;
