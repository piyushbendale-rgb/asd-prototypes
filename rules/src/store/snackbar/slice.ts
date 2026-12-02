import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Severity = 'success' | 'error' | 'info';

type SnackbarModel = {
    open: boolean;
    severity: Severity;
    messages: Array<string>;
    action?: 'dismiss' | 'refresh';
}

export type SnackbarState = {
    snackbar: SnackbarModel;
}

const initialState: SnackbarState = {
    snackbar: { open: false, severity: 'success', messages: [], action: 'dismiss' }
};

const snackbarSlice = createSlice({
    name: 'snackbarState',
    initialState,
    reducers: {
        showSnackbar: (state, action: PayloadAction<SnackbarModel>) => {
            return {
                ...state,
                snackbar: action.payload
            };
        },
        hideSnackbar: (state) => {
            return {
                ...state,
                snackbar: {
                    ...state.snackbar,
                    open: false
                }
            };
        }
    }
});

export const { showSnackbar, hideSnackbar } = snackbarSlice.actions;
export default snackbarSlice;
