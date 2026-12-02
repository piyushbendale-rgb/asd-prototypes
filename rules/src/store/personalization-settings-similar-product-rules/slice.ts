import TableState from '@/models/TableState';
import { FieldMasking } from '@/models/FieldMasking';
import { setLocalStorageItem } from '@/utils/localStorage';
import { FileUploadStatus } from '@/enums/file-upload-status';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SimilarProductRules, UpsellFilterSettings } from '@/models/PersonalizationSettingsSimilarProductRules';

export type FormAction =
    | { type: 'OPEN_CREATE_FORM' }
    | { type: 'OPEN_EDIT_FORM' }
    | { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' };

export type UploadFormAction =
    | { type: 'SET_FILE_UPLOAD_STATUS'; uploadStatus: FileUploadStatus }
    | { type: 'OPEN_IMPORT_FORM' }
    | { type: 'CLOSE_FORM' };

type FormState = {
    openDialog: boolean;
    openDiscardDialog: boolean;
    formType: 'create' | 'edit';
    edited: boolean;
};

type UploadFormState = {
    fileUploadStatus: FileUploadStatus;
    openDialog: boolean;
};

type SimilarProductRulesState = {
    // similarProductRules and upsellFilterEnabled are independently patchable fields on
    // the same document, so each needs its own read/update field mask, unlike the single
    // flat FieldMasking most other personalization-settings resources use.
    fieldMasking: {
        read: FieldMasking['read'];
        update: {
            similarProductRules: FieldMasking['update'];
            upsellFilterEnabled: FieldMasking['update'];
        };
    };
    similarProductRules: SimilarProductRules | null;
    upsellFilterEnabled: UpsellFilterSettings['upsellFilterEnabled'];
    tableState: TableState;
    formState: FormState;
    currentSelectedRule: string | null;
    uploadFormState: UploadFormState;
};

const initialState: SimilarProductRulesState = {
    fieldMasking: {
        read: {
            fields: 'similarProductRules,upsellFilterEnabled'
        },
        update: {
            similarProductRules: {
                fields: 'similarProductRules',
                updateMask: 'similarProductRules'
            },
            upsellFilterEnabled: {
                fields: 'upsellFilterEnabled',
                updateMask: 'upsellFilterEnabled'
            }
        }
    },
    similarProductRules: null,
    upsellFilterEnabled: false,
    tableState: {
        pagination: {
            pageIndex: 0,
            pageSize: 10,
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
    uploadFormState: {
        fileUploadStatus: FileUploadStatus.IDLE,
        openDialog: false,
    },
};

const similarProductRulesSlice = createSlice({
    name: 'personalizationSettingsSimilarProductRulesState',
    initialState,
    reducers: {
        setSimilarProductRules: (state, action: PayloadAction<SimilarProductRules | null>) => ({
            ...state,
            similarProductRules: action.payload
        }),
        setUpsellFilterEnabled: (state, action: PayloadAction<UpsellFilterSettings['upsellFilterEnabled']>) => ({
            ...state,
            upsellFilterEnabled: action.payload
        }),
        setTableState: (state, action: PayloadAction<TableState>) => {
            const newState = {
                ...state,
                tableState: {
                    activeId: action.payload.activeId,
                    pagination: action.payload.pagination ?? state.tableState.pagination,
                    sorting: action.payload.sorting ?? state.tableState.sorting
                }
            };
            setLocalStorageItem('TableState_PersonalizationSettings_SimilarProductsTable', newState.tableState);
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
        setCurrentSelectedRule: (state, action: PayloadAction<string | null>) => ({
            ...state,
            currentSelectedRule: action.payload
        }),
        setUploadState: (state, action: PayloadAction<UploadFormAction>) => {
            switch (action.payload.type) {
                case 'SET_FILE_UPLOAD_STATUS':
                    return {
                        ...state,
                        uploadFormState: {
                            ...state.uploadFormState,
                            fileUploadStatus: action.payload.uploadStatus
                        }
                    };
                case 'OPEN_IMPORT_FORM':
                    return {
                        ...state,
                        uploadFormState: {
                            fileUploadStatus: FileUploadStatus.IDLE,
                            openDialog: true
                        }
                    };
                case 'CLOSE_FORM':
                    return {
                        ...state,
                        uploadFormState: {
                            fileUploadStatus: FileUploadStatus.IDLE,
                            openDialog: false
                        }
                    };
                default:
                    return state;
            }
        }
    }
});

export const {
    setSimilarProductRules,
    setUpsellFilterEnabled,
    setTableState,
    setFormState,
    setCurrentSelectedRule,
    setUploadState,
} = similarProductRulesSlice.actions;

export default similarProductRulesSlice;
