import TableState from '@/models/TableState';
import { setLocalStorageItem } from '@/utils/localStorage';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import CursorPaginationState from '@/models/CursorPaginationState';
import { SpellCorrectionBlocklist } from '@/models/SpellCorrectionBlocklist';

type FormState = {
    openDialog: boolean;
    formType: 'create' | 'edit';
    edited: boolean;
    openDiscardDialog: boolean;
};

export const MAX_SPELL_CORRECTION_BLOCKLIST_LIMIT = 500;

export type FormAction = { type: 'OPEN_CREATE_FORM' }
    | { type: 'OPEN_EDIT_FORM' }
    | { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' };

type SpellCorrectionBlocklistState = {
    spellCorrectionBlocklist: SpellCorrectionBlocklist[];
    currentSpellCorrectionBlocklist: SpellCorrectionBlocklist | null;
    isLoading: boolean;
    openDiscardDialog: boolean;
    formState: FormState;
    tableState: TableState;
    cursorPaginationState: CursorPaginationState;
}

const initialState: SpellCorrectionBlocklistState = {
    spellCorrectionBlocklist: [],
    currentSpellCorrectionBlocklist: null,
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
    // unlike most of the search-optimization domains, this endpoint does paginate server side,
    // so nextPageToken can come back populated - only the first page is read for now and the
    // cursor is parked here for the follow-up that walks the remaining pages
    cursorPaginationState: {
        pageSize: 500,   // blockedspellcorrectterms MaxPerSite is 500 - pagination IS supported by core-api v1
        nextPageToken: null
    }
};

const spellCorrectionBlocklistSlice = createSlice({
    name: 'spellCorrectionBlocklistState',
    initialState,
    reducers: {
        setSpellCorrectionBlocklist: (state, action: PayloadAction<SpellCorrectionBlocklist[]>) => {
            return {
                ...state,
                spellCorrectionBlocklist: action.payload
            };
        },
        setCurrentSpellCorrectionBlocklist: (state, action: PayloadAction<SpellCorrectionBlocklist>) => {
            return {
                ...state,
                currentSpellCorrectionBlocklist: action.payload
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
            setLocalStorageItem('TableState_SpellCorrectionBlocklist', newState.tableState);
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
    setSpellCorrectionBlocklist,
    setCurrentSpellCorrectionBlocklist,
    setIsLoadingState,
    setTableState,
    setCursorPaginationState,
    setFormState
} = spellCorrectionBlocklistSlice.actions;
export default spellCorrectionBlocklistSlice;
