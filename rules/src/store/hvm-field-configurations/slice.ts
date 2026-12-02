import TableState from '@/models/TableState';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { HVMFieldConfigurations } from '@/models/HVMFieldConfigurations';

type FormState = {
    openDialog: boolean;
    formType: 'create' | 'edit';
    edited: boolean;
    openDiscardDialog: boolean;
    discardDialogConfirmationResolver?: (_value: boolean) => void;
};

export type FormAction = { type: 'OPEN_CREATE_FORM' }
    | { type: 'OPEN_EDIT_FORM' }
    | { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' }
    | { type: 'TAB_NAVIGATE_OPEN_DISCARD_DIALOG', discardDialogConfirmationResolver: (_value: boolean) => void };

type HVMFieldConfigurationsState = {
    HVMFieldConfigurations: HVMFieldConfigurations[],
    currentHVMFieldConfigurations: HVMFieldConfigurations | null;
    isLoading: boolean,
    formState: FormState,
    openDiscardDialog: boolean;
    tableState: TableState;
}

const initialState: HVMFieldConfigurationsState = {
    HVMFieldConfigurations: [],
    currentHVMFieldConfigurations: null,
    isLoading: true,
    openDiscardDialog: false,
    formState: {
        openDialog: false,
        formType: 'create',
        edited: false,
        openDiscardDialog: false
    },
    tableState: {
        //TODO: In future pagination need to set null and handle the table row highlight
        pagination: {
            pageIndex: 0,
            pageSize: 10
        },
        activeId: null,
        sorting: []
    }
};

const HVMFieldConfigurationsSlice = createSlice({
    name: 'HVMFieldConfigurationsState',
    initialState,
    reducers: {
        setHVMFieldConfigurations: (state, action: PayloadAction<HVMFieldConfigurations[]>) => {
            return {
                ...state,
                HVMFieldConfigurations: action.payload
            };
        },
        setCurrentHVMFieldConfigurations: (state, action: PayloadAction<HVMFieldConfigurations | null>) => {
            return {
                ...state,
                currentHVMFieldConfigurations: action.payload
            };
        },
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setTableState: (state, action: PayloadAction<number | string | null>) => {
            return {
                ...state,
                tableState: {
                    ...state.tableState,
                    activeId: action.payload
                }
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
                case 'OPEN_EDIT_FORM':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            openDialog: true,
                            formType: 'edit'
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
        }
    }
});

export const {
    setHVMFieldConfigurations,
    setCurrentHVMFieldConfigurations,
    setIsLoadingState,
    setTableState,
    setFormState
} = HVMFieldConfigurationsSlice.actions;

export default HVMFieldConfigurationsSlice;
