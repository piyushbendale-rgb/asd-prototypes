import TableState from '@/models/TableState';
import { setLocalStorageItem } from '@/utils/localStorage';
import { QueryReplacement } from '@/models/QueryReplacement';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import CursorPaginationState from '@/models/CursorPaginationState';

type FormState = {
    openDialog: boolean;
    formType: 'create' | 'edit';
    edited: boolean;
    openDiscardDialog: boolean;
};

export const MAX_QUERY_REPLACEMENTS_LIMIT = 5000;

export type FormAction = { type: 'OPEN_CREATE_FORM' }
    | { type: 'OPEN_EDIT_FORM' }
    | { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' };

type QueryReplacementsState = {
    queryReplacements: QueryReplacement[];
    currentqueryReplacement: QueryReplacement | null;
    isLoading: boolean;
    formState: FormState;
    tableState: TableState;
    openDiscardDialog: boolean;
    cursorPaginationState: CursorPaginationState;
}

const initialState: QueryReplacementsState = {
    queryReplacements: [],
    currentqueryReplacement: null,
    isLoading: true,
    openDiscardDialog: false,
    formState: {
        openDialog: false,
        formType: 'create',
        edited: false,
        openDiscardDialog: false
    },
    tableState: {
        pagination: {
            pageIndex: 0,
            pageSize: 10,
        },
        activeId: null,
        sorting: []
    },
    // the query-replacement backend doesn't support pagination yet - so this is only provisioned ahead of time,
    // the whole list comes back in one go and nextPageToken stays null
    // once the backend starts paginating, this already carries the cursor without any change here
    cursorPaginationState: {
        pageSize: 1000,  // server side max - 5000 , but keeping it 1000 for now
        nextPageToken: null
    }
};

const queryReplacementsSlice = createSlice({
    name: 'queryReplacementsState',
    initialState,
    reducers: {
        setQueryReplacements: (state, action: PayloadAction<QueryReplacement[]>) => {
            return {
                ...state,
                queryReplacements: action.payload
            };
        },
        setCurrentQueryReplacement: (state, action: PayloadAction<QueryReplacement>) => {
            return {
                ...state,
                currentqueryReplacement: action.payload
            };
        },
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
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
            setLocalStorageItem('TableState_QueryReplacements', newState.tableState);
            return newState;
        },
        setCursorPaginationState: (state, action: PayloadAction<{ nextPageToken: string | null }>) => {
            return {
                ...state,
                cursorPaginationState: {
                    ...state.cursorPaginationState,
                    nextPageToken: action.payload.nextPageToken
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
    setQueryReplacements,
    setCurrentQueryReplacement,
    setIsLoadingState,
    setTableState,
    setCursorPaginationState,
    setFormState
} = queryReplacementsSlice.actions;
export default queryReplacementsSlice;
