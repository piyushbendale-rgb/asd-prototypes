//TODO: rename folder to dev-notes
import { DevNote } from '@/models/DevNote';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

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

export type DevNotesState = {
    isLoading: boolean;
    devNote: DevNote | null;
    formState: FormState;
}

const initialState: DevNotesState = {
    isLoading: true,
    devNote: null,
    formState: {
        openDialog: false,
        edited: false,
        openDiscardDialog: false
    },
};

const devNotesSlice = createSlice({
    name: 'devNotesState',
    initialState,
    reducers: {
        setdevNote: (state, action: PayloadAction<DevNote>) => {
            return {
                ...state,
                devNote: action.payload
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
    setdevNote,
    setIsLoadingState,
    setFormState
} = devNotesSlice.actions;
export default devNotesSlice;
