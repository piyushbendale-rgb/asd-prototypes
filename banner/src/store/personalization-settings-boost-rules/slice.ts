import TableState from '@/models/TableState';
import { FieldMasking } from '@/models/FieldMasking';
import { setLocalStorageItem } from '@/utils/localStorage';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { BoostRule, BoostRules } from '@/models/PersonalizationSettingsBoostRules';

type FormState = {
    openDialog: boolean;
    openDiscardDialog: boolean;
    formType: 'create' | 'edit';
    edited: boolean;
};

export type FormAction =
    { type: 'OPEN_CREATE_FORM' }
    | { type: 'OPEN_EDIT_FORM' }
    | { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' };


type BoostedProductState = {
    fieldMasking: FieldMasking;
    isLoading: boolean;
    boostRules: BoostRules | null;
    tableState: TableState;
    formState: FormState;
    currentSelectedRule: BoostRule | null;
    editingRule: string;
    showEditorOpenError: boolean;
};

const initialState: BoostedProductState = {
    fieldMasking: {
        read: {
            fields: 'boostRules'
        },
        update: {
            fields: 'boostRules',
            updateMask: 'boostRules'
        }
    },
    isLoading: true,
    boostRules: null,
    editingRule: '',
    showEditorOpenError: false,
    tableState: {
        pagination: {
            pageIndex: 0,
            pageSize: 5,
        },
        activeId: null,
        sorting: [],
    },
    formState: {
        openDialog: false,
        openDiscardDialog: false,
        formType: 'create',
        edited: false,
    },
    currentSelectedRule: null,
};

const boostRulesSlice = createSlice({
    name: 'personalizationSettingsBoostRulesState',
    initialState,
    reducers: {
        setIsLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setBoostRules: (state, action: PayloadAction<BoostRules | null>) => {
            return {
                ...state,
                boostRules: action.payload
            };
        },
        setTableState: (state, action: PayloadAction<TableState>) => {
            const newState = {
                ...state,
                tableState: {
                    activeId: action.payload.activeId,
                    pagination: action.payload.pagination ?? state.tableState.pagination,
                    sorting: action.payload.sorting ?? state.tableState.sorting
                }
            };

            setLocalStorageItem('TableState_PersonalizationSettings_GlobalBoostedRulesTable', newState.tableState);

            return newState;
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
                        currentSelectedRule: null,
                        formState: {
                            ...state.formState,
                            openDialog: false,
                            openDiscardDialog: false,
                            edited: false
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
                            openDiscardDialog: true
                        }
                    };

                case 'CLOSE_DISCARD_DIALOG':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            openDiscardDialog: false
                        }
                    };

                default:
                    return state;
            }
        },
        setCurrentSelectedRule: (state, action: PayloadAction<BoostRule | null>) => {
            return {
                ...state,
                currentSelectedRule: action.payload
            };
        },
        setEditingRule: (state, action: PayloadAction<string>) => {
            return {
                ...state,
                editingRule: action.payload
            };
        },
        toggleShowEditorOpenError: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                showEditorOpenError: action.payload
            };
        }
    }
});

export const {
    setIsLoading,
    setFormState,
    setBoostRules,
    setTableState,
    setCurrentSelectedRule,
    setEditingRule,
    toggleShowEditorOpenError,
} = boostRulesSlice.actions;

export default boostRulesSlice;

