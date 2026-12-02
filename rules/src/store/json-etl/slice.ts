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

type JsonEtlState = {
    formState: FormState,
    jsonEtlCircularLoading: boolean
}

const initialState: JsonEtlState = {
    formState: {
        openDialog: false,
        edited: false,
        openDiscardDialog: false
    },
    jsonEtlCircularLoading: false
};

const jsonEtlSlice = createSlice({
    name: 'jsonEtlState',
    initialState,
    reducers: {
        setJSONEtlCircularLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                jsonEtlCircularLoading: action.payload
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
    setJSONEtlCircularLoading,
    setFormState
} = jsonEtlSlice.actions;

export default jsonEtlSlice;
