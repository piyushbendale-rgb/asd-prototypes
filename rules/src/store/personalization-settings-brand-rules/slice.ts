import TableState from '@/models/TableState';
import { FieldMasking } from '@/models/FieldMasking';
import { setLocalStorageItem } from '@/utils/localStorage';
import { FileUploadStatus } from '@/enums/file-upload-status';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { BrandRule, BrandRules } from '@/models/PersonalizationSettingsBrandRules';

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

type BrandRulesState = {
    fieldMasking: FieldMasking;
    brandRules: BrandRules | null;
    blockedBrands: {
        rules: BrandRule[];
        tableState: TableState;
        formState: FormState;
        currentSelectedRule: string | null;
        uploadFormState: UploadFormState;
    };
    boostedBrands: {
        rules: BrandRule[];
        tableState: TableState;
        formState: FormState;
        currentSelectedRule: string | null;
        uploadFormState: UploadFormState;
    };
};

const initialState: BrandRulesState = {
    fieldMasking: {
        read: {
            fields: 'brandRules'
        },
        update: {
            fields: 'brandRules',
            updateMask: 'brandRules'
        }
    },
    brandRules: null,
    blockedBrands: {
        rules: [],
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
    },
    boostedBrands: {
        rules: [],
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
    }
};

const brandRulesSlice = createSlice({
    name: 'personalizationSettingsBrandRulesState',
    initialState,
    reducers: {
        setBrandRules: (state, action: PayloadAction<BrandRules | null>) => ({
            ...state,
            brandRules: action.payload,
            blockedBrands: {
                ...state.blockedBrands,
                rules: action.payload?.rules.filter(rule => rule.blocked.length > 0) ?? []
            },
            boostedBrands: {
                ...state.boostedBrands,
                rules: action.payload?.rules.filter(rule => rule.boosted.length > 0) ?? []
            }
        }),
        setBlockedBrandsTableState: (state, action: PayloadAction<TableState>) => {
            const newState = {
                ...state,
                blockedBrands: {
                    ...state.blockedBrands,
                    tableState: {
                        activeId: action.payload.activeId,
                        pagination: action.payload.pagination ?? state.blockedBrands.tableState.pagination,
                        sorting: action.payload.sorting ?? state.blockedBrands.tableState.sorting
                    }
                }
            };
            setLocalStorageItem('TableState_PersonalizationSettings_GlobalBlockedBrandsTable', newState.blockedBrands.tableState);
            return newState;
        },
        setBoostedBrandsTableState: (state, action: PayloadAction<TableState>) => {
            const newState = {
                ...state,
                boostedBrands: {
                    ...state.boostedBrands,
                    tableState: {
                        activeId: action.payload.activeId,
                        pagination: action.payload.pagination ?? state.boostedBrands.tableState.pagination,
                        sorting: action.payload.sorting ?? state.boostedBrands.tableState.sorting
                    }
                }
            };
            setLocalStorageItem('TableState_PersonalizationSettings_BoostedBrandRulesTable', newState.boostedBrands.tableState);
            return newState;
        },
        setBlockedBrandsFormState: (state, action: PayloadAction<FormAction>) => {
            switch (action.payload.type) {
                case 'OPEN_CREATE_FORM':
                    return {
                        ...state,
                        blockedBrands: {
                            ...state.blockedBrands,
                            formState: {
                                ...state.blockedBrands.formState,
                                openDialog: true,
                                formType: 'create'
                            }
                        }
                    };
                case 'OPEN_EDIT_FORM':
                    return {
                        ...state,
                        blockedBrands: {
                            ...state.blockedBrands,
                            formState: {
                                ...state.blockedBrands.formState,
                                openDialog: true,
                                formType: 'edit'
                            }
                        }
                    };
                case 'CLOSE_FORM':
                    return {
                        ...state,
                        blockedBrands: {
                            ...state.blockedBrands,
                            currentSelectedRule: null,
                            formState: {
                                ...state.blockedBrands.formState,
                                openDialog: false,
                                openDiscardDialog: false,
                                edited: false
                            }
                        }
                    };
                case 'FORM_EDITED':
                    return {
                        ...state,
                        blockedBrands: {
                            ...state.blockedBrands,
                            formState: {
                                ...state.blockedBrands.formState,
                                edited: true
                            }
                        }
                    };
                case 'FORM_RESETED':
                    return {
                        ...state,
                        blockedBrands: {
                            ...state.blockedBrands,
                            formState: {
                                ...state.blockedBrands.formState,
                                edited: false
                            }
                        }
                    };
                case 'OPEN_DISCARD_DIALOG':
                    return {
                        ...state,
                        blockedBrands: {
                            ...state.blockedBrands,
                            formState: {
                                ...state.blockedBrands.formState,
                                edited: true,
                                openDiscardDialog: true
                            }
                        }
                    };
                case 'CLOSE_DISCARD_DIALOG':
                    return {
                        ...state,
                        blockedBrands: {
                            ...state.blockedBrands,
                            formState: {
                                ...state.blockedBrands.formState,
                                openDiscardDialog: false
                            }
                        }
                    };
                default:
                    return state;
            }
        },
        setBoostedBrandsFormState: (state, action: PayloadAction<FormAction>) => {
            switch (action.payload.type) {
                case 'OPEN_CREATE_FORM':
                    return {
                        ...state,
                        boostedBrands: {
                            ...state.boostedBrands,
                            formState: {
                                ...state.boostedBrands.formState,
                                openDialog: true,
                                formType: 'create'
                            }
                        }
                    };
                case 'OPEN_EDIT_FORM':
                    return {
                        ...state,
                        boostedBrands: {
                            ...state.boostedBrands,
                            formState: {
                                ...state.boostedBrands.formState,
                                openDialog: true,
                                formType: 'edit'
                            }
                        }
                    };
                case 'CLOSE_FORM':
                    return {
                        ...state,
                        boostedBrands: {
                            ...state.boostedBrands,
                            currentSelectedRule: null,
                            formState: {
                                ...state.boostedBrands.formState,
                                openDialog: false,
                                openDiscardDialog: false,
                                edited: false
                            }
                        }
                    };
                case 'FORM_EDITED':
                    return {
                        ...state,
                        boostedBrands: {
                            ...state.boostedBrands,
                            formState: {
                                ...state.boostedBrands.formState,
                                edited: true
                            }
                        }
                    };
                case 'FORM_RESETED':
                    return {
                        ...state,
                        boostedBrands: {
                            ...state.boostedBrands,
                            formState: {
                                ...state.boostedBrands.formState,
                                edited: false
                            }
                        }
                    };
                case 'OPEN_DISCARD_DIALOG':
                    return {
                        ...state,
                        boostedBrands: {
                            ...state.boostedBrands,
                            formState: {
                                ...state.boostedBrands.formState,
                                edited: true,
                                openDiscardDialog: true
                            }
                        }
                    };
                case 'CLOSE_DISCARD_DIALOG':
                    return {
                        ...state,
                        boostedBrands: {
                            ...state.boostedBrands,
                            formState: {
                                ...state.boostedBrands.formState,
                                openDiscardDialog: false
                            }
                        }
                    };
                default:
                    return state;
            }
        },
        setCurrentBlockedBrand: (state, action: PayloadAction<string>) => ({
            ...state,
            blockedBrands: {
                ...state.blockedBrands,
                currentSelectedRule: action.payload
            }
        }),
        setCurrentBoostedBrand: (state, action: PayloadAction<string>) => ({
            ...state,
            boostedBrands: {
                ...state.boostedBrands,
                currentSelectedRule: action.payload
            }
        }),
        setBlockedBrandsUploadState: (state, action: PayloadAction<UploadFormAction>) => {
            switch (action.payload.type) {
                case 'SET_FILE_UPLOAD_STATUS':
                    return {
                        ...state,
                        blockedBrands: {
                            ...state.blockedBrands,
                            uploadFormState: {
                                ...state.blockedBrands.uploadFormState,
                                fileUploadStatus: action.payload.uploadStatus
                            }
                        }
                    };
                case 'OPEN_IMPORT_FORM':
                    return {
                        ...state,
                        blockedBrands: {
                            ...state.blockedBrands,
                            uploadFormState: {
                                fileUploadStatus: FileUploadStatus.IDLE,
                                openDialog: true
                            }
                        }
                    };
                case 'CLOSE_FORM':
                    return {
                        ...state,
                        blockedBrands: {
                            ...state.blockedBrands,
                            uploadFormState: {
                                fileUploadStatus: FileUploadStatus.IDLE,
                                openDialog: false
                            }
                        }
                    };
                default:
                    return state;
            }
        },
        setBoostedBrandsUploadState: (state, action: PayloadAction<UploadFormAction>) => {
            switch (action.payload.type) {
                case 'SET_FILE_UPLOAD_STATUS':
                    return {
                        ...state,
                        boostedBrands: {
                            ...state.boostedBrands,
                            uploadFormState: {
                                ...state.boostedBrands.uploadFormState,
                                fileUploadStatus: action.payload.uploadStatus
                            }
                        }
                    };
                case 'OPEN_IMPORT_FORM':
                    return {
                        ...state,
                        boostedBrands: {
                            ...state.boostedBrands,
                            uploadFormState: {
                                fileUploadStatus: FileUploadStatus.IDLE,
                                openDialog: true
                            }
                        }
                    };
                case 'CLOSE_FORM':
                    return {
                        ...state,
                        boostedBrands: {
                            ...state.boostedBrands,
                            uploadFormState: {
                                fileUploadStatus: FileUploadStatus.IDLE,
                                openDialog: false
                            }
                        }
                    };
                default:
                    return state;
            }
        }
    }
});

export const {
    setBrandRules,
    setBlockedBrandsTableState,
    setBoostedBrandsTableState,
    setBlockedBrandsFormState,
    setBoostedBrandsFormState,
    setCurrentBlockedBrand,
    setCurrentBoostedBrand,
    setBlockedBrandsUploadState,
    setBoostedBrandsUploadState,
} = brandRulesSlice.actions;

export default brandRulesSlice;
