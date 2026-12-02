import { hideSnackbar, showSnackbar, Severity } from '@/store/snackbar/slice';

export const openSnackbarAction = (
    severity: Severity,
    messages: Array<string>,
    action: 'dismiss' | 'refresh' = 'dismiss') =>
    (dispatch: any) => {
        dispatch(showSnackbar({ open: true, severity, messages, action }));
    };

export const closeSnackbarAction = () =>
    (dispatch: any) => {
        dispatch(hideSnackbar());
    };
