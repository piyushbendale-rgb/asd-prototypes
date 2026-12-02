import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { DisplayFieldSettings } from '@/models/DisplayFieldSettings';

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

type DisplayFieldSettingsState = {
    displayFieldSettings: DisplayFieldSettings,
    isLoading: boolean,
    formState: FormState,
    coreMappingActiveTabIndex: number;
}

const initialState: DisplayFieldSettingsState = {
    displayFieldSettings: {} as DisplayFieldSettings,
    isLoading: true,
    formState: {
        openDialog: false,
        edited: false,
        openDiscardDialog: false
    },
    coreMappingActiveTabIndex: 0
};

const displayFieldSettingsSlice = createSlice({
    name: 'displayFieldSettingsState',
    initialState,
    reducers: {
        setDisplayFieldSettings: (state, action: PayloadAction<DisplayFieldSettings>) => {
            return {
                ...state,
                displayFieldSettings: action.payload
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
        },
        setCoreMappingActiveTabIndex(state, action: PayloadAction<number>) {
            return {
                ...state,
                coreMappingActiveTabIndex: action.payload
            };
        },
    }
});

export const {
    setDisplayFieldSettings,
    setIsLoadingState,
    setFormState,
    setCoreMappingActiveTabIndex
} = displayFieldSettingsSlice.actions;

export default displayFieldSettingsSlice;
