import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { FileUploadStatus } from '@/enums/file-upload-status';
import { ProviderState } from '@/models/ExternalAuthorization';
import { AttentiveCSVStatus } from '@/models/AttentiveCSVStatus';
import { AttentiveCustomerDataStatus } from '@/enums/attentive-customer-data-status';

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

type ProviderAccountLinkDialogState = {
    openDialog: boolean;
    linkedProvider: ProviderState['state'][string] | null;
    linkedProviderAccountId: string | null;
};

export type FormAction = { type: 'OPEN_CREATE_FORM' }
    | { type: 'OPEN_EDIT_FORM' }
    | { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' };

export type FormLinkDialogAction = {
    type: 'OPEN_DIALOG';
    linkedProvider: ProviderState['state'][string] | null;
    linkedProviderAccountId: string | null;
}
    | { type: 'CLOSE_DIALOG' };


type ExternalAuthorizations = {
    openConnectorSelectionDialog: boolean;
    externalAuthorizationConnectorConnected: Array<string>;
    uploadFormState: UploadFormState;
    formState: FormState;
    isLoading: boolean;
    providerAccountIdLoading: boolean;
    providersLoadFailed: boolean;
    providers: ProviderState['state']
    attentiveCSVStatus: AttentiveCSVStatus;
    attentiveCSVStatusLoading: boolean;
    providerAccountLinkDialogState: ProviderAccountLinkDialogState;
}
export type UploadFormAction = { type: 'SET_FILE_UPLOAD_STATUS'; uploadStatus: FileUploadStatus } | { type: 'OPEN_FORM' } | { type: 'CLOSE_FORM' };

const initialState: ExternalAuthorizations = {
    openConnectorSelectionDialog: false,
    externalAuthorizationConnectorConnected: [],
    uploadFormState: {
        fileUploadStatus: FileUploadStatus.IDLE,
        openDialog: false,
    },
    formState: {
        openDialog: false,
        formType: 'create',
        edited: false,
        openDiscardDialog: false
    },
    providers: {},
    isLoading: true,
    providerAccountIdLoading: false,
    providersLoadFailed: false,
    attentiveCSVStatus: {
        customerCount: 0,
        processingCustomerData: AttentiveCustomerDataStatus.UNINITIALIZED
    },
    attentiveCSVStatusLoading: true,
    providerAccountLinkDialogState: {
        openDialog: false,
        linkedProvider: null,
        linkedProviderAccountId: null
    }
};

const externalAuthorizations = createSlice({
    name: 'externalAuthorizationsState',
    initialState,
    reducers: {
        setConnectorSelectionDialog: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                openConnectorSelectionDialog: action.payload,
            };
        },
        setProviders: (state, action: PayloadAction<ProviderState['state']>) => {
            return {
                ...state,
                providers: action.payload
            };
        },
        setSummary: (state, action: PayloadAction<ProviderState>) => {
            return {
                ...state,
                summary: action.payload
            };
        },
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setProvidersLoadFailed: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                providersLoadFailed: action.payload
            };
        },
        setIsProviderAccountIdLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                providerAccountIdLoading: action.payload
            };
        },
        setExternalAuthorizationConnectorConnected: (state, action: PayloadAction<Array<string>>) => {
            const updatedConnectors = [...state.externalAuthorizationConnectorConnected, ...action.payload];

            return {
                ...state,
                externalAuthorizationConnectorConnected: updatedConnectors,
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
        setFormLinkDialogState: (state, action: PayloadAction<FormLinkDialogAction>) => {
            switch (action.payload.type) {
                case 'OPEN_DIALOG':
                    return {
                        ...state,
                        providerAccountLinkDialogState: {
                            openDialog: true,
                            linkedProvider: action.payload.linkedProvider,
                            linkedProviderAccountId: action.payload.linkedProviderAccountId
                        }
                    };
                case 'CLOSE_DIALOG':
                    return {
                        ...state,
                        providerAccountLinkDialogState: {
                            openDialog: false,
                            linkedProvider: null,
                            linkedProviderAccountId: null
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
        setExternalAuthProviderCSVStatus: (state, action: PayloadAction<AttentiveCSVStatus>) => {
            return {
                ...state,
                attentiveCSVStatus: {
                    customerCount: action.payload.customerCount,
                    processingCustomerData: action.payload.processingCustomerData
                }
            };
        },
        setIsExternalAuthProviderCSVStatusLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                attentiveCSVStatusLoading: action.payload
            };
        },
    }
});

export const {
    setSummary,
    setFormState,
    setProviders,
    setIsLoadingState,
    setProvidersLoadFailed,
    setIsProviderAccountIdLoadingState,
    setFormLinkDialogState,
    setUploadFormState,
    setConnectorSelectionDialog,
    setExternalAuthorizationConnectorConnected,
    setExternalAuthProviderCSVStatus,
    setIsExternalAuthProviderCSVStatusLoadingState
} = externalAuthorizations.actions;

export default externalAuthorizations;
