import TableState from '@/models/TableState';
import { Redirects } from '@/models/Redirects';
import { setLocalStorageItem } from '@/utils/localStorage';
import { FileUploadStatus } from '@/enums/file-upload-status';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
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

export const MAX_REDIRECTS_LIMIT = 20000;

type ExistingRedirectsDialogState = {
    openDialog: boolean;
}

export type FormAction = { type: 'OPEN_CREATE_FORM' }
    | { type: 'OPEN_EDIT_FORM' }
    | { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' };
export type UploadFormAction = { type: 'SET_FILE_UPLOAD_STATUS'; uploadStatus: FileUploadStatus } | { type: 'OPEN_FORM' } | { type: 'CLOSE_FORM' };
export type ExistingDialogAction = { type: 'OPEN_DIALOG' } | { type: 'CLOSE_DIALOG' };

type RedirectsState = {
    redirects: Redirects[];
    currentRedirects: Redirects | null;
    analyticsLinkQuery: string | null;
    isLoading: boolean;
    openDiscardDialog: boolean;
    formState: FormState;
    uploadFormState: UploadFormState;
    fileUploadingState: boolean;
    existingRedirectsDialogState: ExistingRedirectsDialogState;
    searchData: Redirects[];
    tableState: TableState;
    cursorPaginationState: CursorPaginationState;
}

const initialState: RedirectsState = {
    redirects: [],
    currentRedirects: null,
    analyticsLinkQuery: null,
    isLoading: true,
    openDiscardDialog: false,
    formState: {
        openDialog: false,
        formType: 'create',
        edited: false,
        openDiscardDialog: false
    },
    existingRedirectsDialogState: {
        openDialog: false,
    },
    uploadFormState: {
        fileUploadStatus: FileUploadStatus.IDLE,
        openDialog: false,
    },
    fileUploadingState: false,
    searchData: [],
    tableState: {
        pagination: {
            pageIndex: 0,
            pageSize: 10,
        },
        activeId: null,
        sorting: []
    },
    // the redirects backend doesn't support pagination yet - so this is only provisioned ahead of time,
    // the whole list comes back in one go and nextPageToken stays null
    // once the backend starts paginating, this already carries the cursor without any change here
    cursorPaginationState: {
        pageSize: 1000,   // capped at 1000 (redirects MaxPerSite is 20,000)
        nextPageToken: null
    }
};

const redirectsSlice = createSlice({
    name: 'redirectsState',
    initialState,
    reducers: {
        setRedirect: (state, action: PayloadAction<Redirects[]>) => {
            return {
                ...state,
                redirects: action.payload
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
        setCurrentRedirect: (state, action: PayloadAction<Redirects>) => {
            return {
                ...state,
                currentRedirects: action.payload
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
        setSearchData: (state, action: PayloadAction<Redirects[]>) => {
            return {
                ...state,
                searchData: action.payload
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
            setLocalStorageItem('TableState_Redirects', newState.tableState);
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
        setExistingRedirectsDialogState: (state, action: PayloadAction<ExistingDialogAction>) => {
            switch (action.payload.type) {
                case 'OPEN_DIALOG':
                    return {
                        ...state,
                        existingRedirectsDialogState: {
                            openDialog: true,
                        }
                    };
                case 'CLOSE_DIALOG':
                    return {
                        ...state,
                        existingRedirectsDialogState: {
                            openDialog: false,
                        }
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
    setRedirect,
    setCursorPaginationState,
    setFormState,
    setSearchData,
    setAnalyticsLinkQuery,
    setIsLoadingState,
    setCurrentRedirect,
    setUploadFormState,
    setExistingRedirectsDialogState,
    setTableState
} = redirectsSlice.actions;

export default redirectsSlice;
