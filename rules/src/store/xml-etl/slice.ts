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

type XmlEtlState = {
    formState: FormState,
    xmlEtlCircularLoading: boolean
}

const initialState: XmlEtlState = {
    formState: {
        openDialog: false,
        edited: false,
        openDiscardDialog: false
    },
    xmlEtlCircularLoading: false,
};

const xmlEtlSlice = createSlice({
    name: 'xmlEtlState',
    initialState,
    reducers: {
        setXMLEtlCircularLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                xmlEtlCircularLoading: action.payload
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
    setXMLEtlCircularLoading,
    setFormState
} = xmlEtlSlice.actions;

export default xmlEtlSlice;
