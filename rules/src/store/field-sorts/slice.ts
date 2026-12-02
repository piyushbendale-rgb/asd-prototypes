import TableState from '@/models/TableState';
import { FieldSorts } from '@/models/FieldSorts';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type FormState = {
    openDialog: boolean;
    formType: 'create' | 'edit';
    edited: boolean;
    openDiscardDialog: boolean;
};

export type FormAction = { type: 'OPEN_CREATE_FORM' }
    | { type: 'OPEN_EDIT_FORM' }
    | { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' };

type FieldSortsState = {
    fieldSorts: FieldSorts[];
    currentFieldSorts: FieldSorts | null;
    isLoading: boolean;
    openDiscardDialog: boolean;
    formState: FormState;
    tableState: TableState;
}

const initialState: FieldSortsState = {
    fieldSorts: [],
    currentFieldSorts: null,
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

const fieldSortsSlice = createSlice({
    name: 'fieldSortsState',
    initialState,
    reducers: {
        setFieldSorts: (state, action: PayloadAction<FieldSorts[]>) => {
            return {
                ...state,
                fieldSorts: action.payload
            };
        },
        setCurrentFieldSorts: (state, action: PayloadAction<FieldSorts | null>) => {
            return {
                ...state,
                currentFieldSorts: action.payload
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
                default:
                    return state;
            }
        },
    }
});

export const {
    setFieldSorts,
    setCurrentFieldSorts,
    setIsLoadingState,
    setFormState,
    setTableState
} = fieldSortsSlice.actions;

export default fieldSortsSlice;
