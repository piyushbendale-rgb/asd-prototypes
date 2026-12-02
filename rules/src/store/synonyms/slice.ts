import { Synonyms } from '@/models/Synonyms';
import TableState from '@/models/TableState';
import { SynonymsType } from '@/enums/synonyms-type';
import { setLocalStorageItem } from '@/utils/localStorage';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { FileUploadStatus } from '@/enums/file-upload-status';
import CursorPaginationState from '@/models/CursorPaginationState';

type FormState = {
    openDialog: boolean;
    formType: 'create' | 'edit';
    edited: boolean;
    openDiscardDialog: boolean;
};

type UploadFormState = {
    fileUploadStatus: FileUploadStatus;
    openDialog: boolean;
};

export const MAX_SYNONYMS_LIMIT = 5000;

export type FormAction = { type: 'OPEN_CREATE_FORM' }
    | { type: 'OPEN_EDIT_FORM' }
    | { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' };
export type UploadFormAction = { type: 'SET_FILE_UPLOAD_STATUS'; uploadStatus: FileUploadStatus } | { type: 'OPEN_FORM' } | { type: 'CLOSE_FORM' };

type SynonymsState = {
    groupedSynonyms: Synonyms[];
    oneWaySynonyms: Synonyms[];
    currentsynonym: Synonyms | null;
    analyticsLinkQuery: string | null;
    filteredSynonyms: Synonyms[];
    isLoading: boolean;
    synonymsActiveTabIndex: number; 
    openDiscardDialog: boolean;
    formState: FormState;
    uploadFormState: UploadFormState;
    fileUploadingState: boolean;
    oneWaySearchData: Synonyms[];
    groupedSearchData: Synonyms[];
    oneWayTableState: TableState;
    groupedTableState: TableState;
    cursorPaginationState: CursorPaginationState;
}

const initialState: SynonymsState = {
    groupedSynonyms: [],
    oneWaySynonyms: [],
    currentsynonym: null,
    analyticsLinkQuery: null,
    filteredSynonyms: [],
    isLoading: true,
    synonymsActiveTabIndex: 0,
    openDiscardDialog: false,
    formState: {
        openDialog: false,
        formType: 'create',
        edited: false,
        openDiscardDialog: false
    },
    uploadFormState: {
        fileUploadStatus: FileUploadStatus.IDLE,
        openDialog: false,
    },
    fileUploadingState: false,
    oneWaySearchData: [],
    groupedSearchData: [],
    oneWayTableState: {
        pagination: { pageIndex: 0, pageSize: 10 },
        activeId: null,
        sorting: [],
    },
    groupedTableState: {
        pagination: { pageIndex: 0, pageSize: 10 },
        activeId: null,
        sorting: [],
    },
    // the synonyms backend doesn't support pagination yet - so this is only provisioned ahead of time,
    // the whole list comes back in one go and nextPageToken stays null
    // once the backend starts paginating, this already carries the cursor without any change here
    cursorPaginationState: {
        pageSize: 1000,   // synonyms MaxPerSite - 5000, capped to 1000 for now
        nextPageToken: null
    }
};

const synonymsSlice = createSlice({
    name: 'synonymsState',
    initialState,
    reducers: {
        setSynonyms: (state, action: PayloadAction<Synonyms[]>) => {
            const groupedSynonyms: Synonyms[] = [], oneWaySynonyms: Synonyms[] = [];
            action.payload.forEach((synonym) => {
                if (synonym.type === SynonymsType.ONEWAY) {
                    oneWaySynonyms.push(synonym);
                } else {
                    groupedSynonyms.push(synonym);
                }
            });

            return {
                ...state,
                groupedSynonyms,
                oneWaySynonyms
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
        setCurrentSynonym: (state, action: PayloadAction<Synonyms | null>) => {
            return {
                ...state,
                currentsynonym: action.payload
            };
        },
        setAnalyticsLinkQuery: (state, action: PayloadAction<string | null>) => {
            return {
                ...state,
                analyticsLinkQuery: action.payload
            };
        },
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setSynonymsActiveTabIndexState: (state, action: PayloadAction<number>) => {
            return {
                ...state,
                synonymsActiveTabIndex: action.payload
            };
        },
        setOneWaySearchData: (state, action: PayloadAction<Synonyms[]>) => {
            return {
                ...state,
                oneWaySearchData: action.payload
            };
        },
        setGroupedSearchData: (state, action: PayloadAction<Synonyms[]>) => {
            return {
                ...state,
                groupedSearchData: action.payload
            };
        },
        setGroupedSynonymsTableState: (state, action: PayloadAction<TableState>) => {
            const newState = {
                ...state,
                groupedTableState: {
                    activeId: action.payload.activeId,
                    pagination: action.payload.pagination ?? state.groupedTableState.pagination,
                    sorting: action.payload.sorting ?? state.groupedTableState.sorting,
                }
            };
            setLocalStorageItem('TableState_GroupedSynonyms', newState.groupedTableState);
            return newState;
        },
        setOneWaySynonymsTableState: (state, action: PayloadAction<TableState>) => {
            const newState = {
                ...state,
                oneWayTableState: {
                    activeId: action.payload.activeId,
                    pagination: action.payload.pagination ?? state.oneWayTableState.pagination,
                    sorting: action.payload.sorting ?? state.oneWayTableState.sorting,
                }
            };
            setLocalStorageItem('TableState_OneWaySynonyms', newState.oneWayTableState);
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
        },
        setUploadFormState: (state, action: PayloadAction<UploadFormAction>) => {
            switch (action.payload.type) {
                case 'SET_FILE_UPLOAD_STATUS':
                    return {
                        ...state,
                        uploadFormState: {
                            ...state.uploadFormState,
                            fileUploadStatus: action.payload.uploadStatus,
                        }
                    };
                case 'OPEN_FORM':
                    return {
                        ...state,
                        uploadFormState: {
                            ...state.uploadFormState,
                            fileUploadStatus: FileUploadStatus.IDLE,
                            openDialog: true
                        }
                    };
                case 'CLOSE_FORM':
                    return {
                        ...state,

                        uploadFormState: {
                            ...state.uploadFormState,
                            fileUploadStatus: FileUploadStatus.IDLE,
                            openDialog: false,
                        }
                    };
                default:
                    return state;
            }
        },
        setFileUplaodingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                fileUploadingState: action.payload
            };
        },
    }
});

export const {
    setFormState,
    setSynonyms,
    setCurrentSynonym,
    setAnalyticsLinkQuery,
    setIsLoadingState,
    setSynonymsActiveTabIndexState,
    setFileUplaodingState,
    setUploadFormState,
    setOneWaySearchData,
    setGroupedSearchData,
    setGroupedSynonymsTableState,
    setOneWaySynonymsTableState,
    setCursorPaginationState,
} = synonymsSlice.actions;
export default synonymsSlice;
