import TableState from '@/models/TableState';
import { setLocalStorageItem } from '@/utils/localStorage';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import CursorPaginationState from '@/models/CursorPaginationState';
import { AutoCompleteBlockList } from '@/models/AutoCompleteBlockList';

type FormState = {
    openDialog: boolean;
    formType: 'create' | 'edit';
    edited: boolean;
    openDiscardDialog: boolean;
}

export type FormAction = { type: 'OPEN_CREATE_FORM' }
    | { type: 'OPEN_EDIT_FORM' }
    | { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' }

type ExcludedTermsState = {
    autoCompleteBlockList: AutoCompleteBlockList[];
    currentAutoCompleteBlockList: AutoCompleteBlockList | null;
    isLoading: boolean;
    openDiscardDialog: boolean;
    formState: FormState;
    tableState: TableState;
    cursorPaginationState: CursorPaginationState;
}

const initialState: ExcludedTermsState = {
    autoCompleteBlockList: [],
    isLoading: true,
    openDiscardDialog: false,
    currentAutoCompleteBlockList: null,
    formState: {
        openDialog: false,
        formType: 'create',
        edited: false,
        openDiscardDialog: false
    },
    tableState: {
        pagination: { pageIndex: 0, pageSize: 10 },
        activeId: null,
        sorting: []
    },
    // this endpoint does paginate server side, so nextPageToken can come back populated - only the first
    // page is read for now (the legacy call was capped at 25 anyway) and the cursor is parked here for
    // the follow-up that walks the remaining pages
    cursorPaginationState: {
        pageSize: 10,
        nextPageToken: null
    }
};

const autoCompleteBlockListSlice = createSlice({
    name: 'autoCompleteBlockListState',
    initialState,
    reducers: {
        setAutoCompleteBlockList: (state, action: PayloadAction<AutoCompleteBlockList[]>) => {
            return {
                ...state,
                autoCompleteBlockList: action.payload
            };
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
        setCurrentAutoCompleteBlockList: (state, action: PayloadAction<AutoCompleteBlockList>) => {
            return {
                ...state,
                currentAutoCompleteBlockList: action.payload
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
            setLocalStorageItem('TableState_autoCompleteBlockList', newState.tableState);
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
        }
    }
});

export const {
    setFormState,
    setTableState,
    setIsLoadingState,
    setAutoCompleteBlockList,
    setCurrentAutoCompleteBlockList,
    setCursorPaginationState,
} = autoCompleteBlockListSlice.actions;
export default autoCompleteBlockListSlice;
