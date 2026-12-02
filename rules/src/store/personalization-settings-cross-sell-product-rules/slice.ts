import TableState from '@/models/TableState';
import { FieldMasking } from '@/models/FieldMasking';
import { setLocalStorageItem } from '@/utils/localStorage';
import { FileUploadStatus } from '@/enums/file-upload-status';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CrossSellProductRules } from '@/models/PersonalizationSettingsCrossSellProductRules';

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

type CrossSellProductRulesState = {
    fieldMasking: FieldMasking;
    crossSellProductRules: CrossSellProductRules | null;
    tableState: TableState;
    formState: FormState;
    currentSelectedRule: string | null;
    uploadFormState: UploadFormState;
};

const initialState: CrossSellProductRulesState = {
    fieldMasking: {
        read: {
            fields: 'crossSellProductRules'
        },
        update: {
            fields: 'crossSellProductRules',
            updateMask: 'crossSellProductRules'
        }
    },
    crossSellProductRules: null,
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
    uploadFormState: {
        fileUploadStatus: FileUploadStatus.IDLE,
        openDialog: false,
    },
};

const crossSellProductRulesSlice = createSlice({
    name: 'personalizationSettingsCrossSellProductRulesState',
    initialState,
    reducers: {
        setCrossSellProductRules: (state, action: PayloadAction<CrossSellProductRules | null>) => ({
            ...state,
            crossSellProductRules: action.payload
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
            setLocalStorageItem('TableState_PersonalizationSettings_CrossSellProductRulesTable', newState.tableState);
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
    setCrossSellProductRules,
    setTableState,
    setFormState,
    setCurrentSelectedRule,
    setUploadState
} = crossSellProductRulesSlice.actions;

export default crossSellProductRulesSlice;
