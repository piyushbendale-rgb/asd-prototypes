import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SearchConfiguration } from '@/models/SearchConfigurations';

type FormState = {
    openDialog: boolean;
    formType: 'create';
    edited: boolean;
    openDiscardDialog: boolean;
    discardDialogConfirmationResolver?: (_value: boolean) => void;
};

export type FormAction = { type: 'OPEN_CREATE_FORM' }
    | { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' }
    | { type: 'TAB_NAVIGATE_OPEN_DISCARD_DIALOG', discardDialogConfirmationResolver: (_value: boolean) => void };

export type SearchConfigurationsState = {
    searchConfigurations: { [key: string]: SearchConfiguration };
    isLoading: boolean;
    openDiscardDialog: boolean;
    formState: FormState;
}

const initialState: SearchConfigurationsState = {
    searchConfigurations: {}, //TODO: Initialize it with null, to avoid bug when there are no search-configuration present, site will break
    isLoading: true,
    openDiscardDialog: false,
    formState: {
        openDialog: false,
        formType: 'create',
        edited: false,
        openDiscardDialog: false
    }
};

const searchConfigurationsSlice = createSlice({
    name: 'searchConfigurationsState',
    initialState,
    reducers: {
        setSearchConfigurations(state, action: PayloadAction<SearchConfigurationsState['searchConfigurations']>) {
            return {
                ...state,
                searchConfigurations: action.payload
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
                case 'OPEN_CREATE_FORM':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            openDialog: true,
                            formType: 'create'
                        }
                    };
                case 'CLOSE_FORM':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            openDialog: false,
                            edited: false,
                            openDiscardDialog: false
                        }
                    };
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
    }
});

export const {
    setSearchConfigurations,
    setIsLoadingState,
    setFormState
} = searchConfigurationsSlice.actions;

export default searchConfigurationsSlice;
