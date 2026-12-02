import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PersonalizationCoreFields } from '@/models/PersonalizationCoreFields';

type FormState = {
    openDialog: boolean;
    edited: boolean;
    openDiscardDialog: boolean;
    discardDialogConfirmationResolver?: (_value: boolean) => void;
};

export type FormAction = { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' }
    | { type: 'TAB_NAVIGATE_OPEN_DISCARD_DIALOG', discardDialogConfirmationResolver: (_value: boolean) => void };

type PersonalizationCoreFieldsState = {
    personalizationCoreFields: PersonalizationCoreFields
    isLoading: boolean,
    formState: FormState,
}

const initialState: PersonalizationCoreFieldsState = {
    personalizationCoreFields: {} as PersonalizationCoreFields,
    isLoading: true,
    formState: {
        openDialog: false,
        edited: false,
        openDiscardDialog: false
    },
};

const personalizationCoreFieldsSlice = createSlice({
    name: 'personalizationCoreFieldsState',
    initialState,
    reducers: {
        setPersonalizationCoreFields: (state, action: PayloadAction<PersonalizationCoreFields>) => {
            return {
                ...state,
                personalizationCoreFields: action.payload
            };
        },
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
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
                case 'TAB_NAVIGATE_OPEN_DISCARD_DIALOG':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            openDiscardDialog: true,
                            discardDialogConfirmationResolver: action.payload.discardDialogConfirmationResolver
                        },
                    };
                default:
                    return state;
            }
        }
    }
});

export const {
    setPersonalizationCoreFields,
    setIsLoadingState,
    setFormState
} = personalizationCoreFieldsSlice.actions;

export default personalizationCoreFieldsSlice;
