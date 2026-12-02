import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { BigCommerceEtlChannel } from '@/models/BigCommerceEtlChannel';

type FormState = {
    openDialog: boolean;
    edited: boolean;
    openDiscardDialog: boolean;
};

export type FormAction = { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' };

type BigCommerceEtlState = {
    isLoading: boolean,
    channels: BigCommerceEtlChannel[] | null,
    formState: FormState,
    bigCommerceEtlCircularLoading: boolean,
    bigCommerceEtlDeltaCircularLoading: boolean
}

const initialState: BigCommerceEtlState = {
    isLoading: true,
    channels: [],
    formState: {
        openDialog: false,
        edited: false,
        openDiscardDialog: false
    },
    bigCommerceEtlCircularLoading: false,
    bigCommerceEtlDeltaCircularLoading: false
};

const bigCommerceEtlSlice = createSlice({
    name: 'bigCommerceEtlState',
    initialState,
    reducers: {
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setBigCommerceEtlCircularLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                bigCommerceEtlCircularLoading: action.payload
            };
        },
        setBigCommerceEtlDeltaCircularLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                bigCommerceEtlDeltaCircularLoading: action.payload
            };
        },
        setBigCommerceEtlChannels: (state, action: PayloadAction<BigCommerceEtlState['channels']>) => {
            return {
                ...state,
                channels: action.payload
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
    setBigCommerceEtlChannels,
    setFormState,
    setBigCommerceEtlCircularLoading,
    setBigCommerceEtlDeltaCircularLoading
} = bigCommerceEtlSlice.actions;

export default bigCommerceEtlSlice;
