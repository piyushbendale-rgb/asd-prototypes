import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AdobeCommerceEtlStore } from '@/models/AdobeCommerceEtlStore';

type FormState = {
    openDialog: boolean;
    edited: boolean;
    openDiscardDialog: boolean;
};

export type FormAction = { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' };

type adobeCommerceEtlState = {
    isLoading: boolean,
    stores: AdobeCommerceEtlStore[],
    formState: FormState,
    adobeCommerceEtlCircularLoading: boolean;
}

const initialState: adobeCommerceEtlState = {
    isLoading: true,
    stores: [],
    formState: {
        openDialog: false,
        edited: false,
        openDiscardDialog: false
    },
    adobeCommerceEtlCircularLoading: false
};

const adobeCommerceEtlSlice = createSlice({
    name: 'adobeCommerceEtlState',
    initialState,
    reducers: {
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setAdobeCommerceEtlStores: (state, action: PayloadAction<adobeCommerceEtlState['stores']>) => {
            return {
                ...state,
                stores: action.payload
            };
        },
        setAdobeCommerceEtlCircularLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                adobeCommerceEtlCircularLoading: action.payload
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
    setIsLoadingState,
    setAdobeCommerceEtlStores,
    setAdobeCommerceEtlCircularLoading,
    setFormState
} = adobeCommerceEtlSlice.actions;

export default adobeCommerceEtlSlice;
