import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type FormState = {
    openDialog: boolean;
    edited: boolean;
    openDiscardDialog: boolean;
};

export type FormAction = { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' };

type CsvEtlState = {
    formState: FormState,
    csvEtlCircularLoading: boolean
}

const initialState: CsvEtlState = {
    formState: {
        openDialog: false,
        edited: false,
        openDiscardDialog: false
    },
    csvEtlCircularLoading: false
};

const csvEtlSlice = createSlice({
    name: 'csvEtlState',
    initialState,
    reducers: {
        setCSVEtlCircularLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                csvEtlCircularLoading: action.payload
            };
        },
        setFormState: (state, action: PayloadAction<FormAction>) => {
            switch (action.payload.type) {
                case 'FORM_EDITED':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            edited: true
                        }
                    };
                case 'FORM_RESETED':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            edited: false
                        }
                    };
                case 'OPEN_DISCARD_DIALOG':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            edited: true,
                            openDiscardDialog: true,
                        },
                    };
                case 'CLOSE_DISCARD_DIALOG':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            edited: true,
                            openDiscardDialog: false,
                        },
                    };
                default:
                    return state;
            }
        }
    }
});

export const {
    setCSVEtlCircularLoading,
    setFormState
} = csvEtlSlice.actions;

export default csvEtlSlice;
