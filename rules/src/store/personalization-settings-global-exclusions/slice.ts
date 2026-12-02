import TableState from '@/models/TableState';
import { FieldMasking } from '@/models/FieldMasking';
import { setLocalStorageItem } from '@/utils/localStorage';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PersonalizationSettings } from '@/models/PersonalizationSettings';
import { GlobalExclusions } from '@/models/PersonalizationSettingsGlobalExclusions';

export const initialSettings: PersonalizationSettings = {
    globalExclusions: {
        version: 3,
        exclusionRules: [],
        inactiveRules: []
    },
    contextualGroupings: {
        version: 3,
        ruleGroups: []
    },
    categoryRules: {
        version: 2,
        rules: []
    },
    brandRules: {
        version: 2,
        rules: []
    },
    crossSellProductRules: {
        version: 1,
        rules: []
    },
    similarProductRules: {
        version: 1,
        rules: []
    },
    upsellFilterEnabled: false,
    ignoredCategories: {
        version: 1,
        categoryIds: []
    },
    generatorSettings: {
        version: 1,
        settings: {
            minMax: {
                minLikelihood: '3',
                minCommon: '2'
            },
            recs: {
                salesMonths: '18',
                clickStreamWeeks: '26'
            },
            topSell: {
                rangeInDays: '90',
                filterTopSellers: '0'
            },
            similar: {
                clickStreamRule: 'Att1',
                topSellerRule: 'Att1'
            }
        }
    },
    boostRules: {
        version: 1,
        rules: []
    }
};

type FormState = {
    openDialog: boolean;
    openDiscardDialog: boolean;
    formType: 'create' | 'edit';
    edited: boolean;
};

export type FormAction =
    | { type: 'OPEN_CREATE_FORM' }
    | { type: 'OPEN_EDIT_FORM' }
    | { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' };

type GlobalExclusionsState = {
    fieldMasking: FieldMasking;
    isLoading: boolean;
    globalExclusions: GlobalExclusions | null;
    warnWords: { [key: string]: string[] };
    editingRule: string;
    showEditorOpenError: boolean;
    excludedRules: {
        tableState: TableState;
        formState: FormState;
        currentSelectedRule: string | null;
    };
    inactiveRules: {
        tableState: TableState;
        formState: FormState;
        currentSelectedRule: string | null;
    };
};

const initialState: GlobalExclusionsState = {
    fieldMasking: {
        read: {
            fields: 'globalExclusions'
        },
        update: {
            fields: 'globalExclusions',
            updateMask: 'globalExclusions'
        }
    },
    isLoading: true,
    globalExclusions: null,
    warnWords: {},
    editingRule: '',
    showEditorOpenError: false,
    excludedRules: {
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
    },
    inactiveRules: {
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
    },
};

const globalExclusionsSlice = createSlice({
    name: 'personalizationSettingsGlobalExclusionsState',
    initialState,
    reducers: {
        setIsLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setGlobalExclusions: (state, action: PayloadAction<GlobalExclusions | null>) => {
            return {
                ...state,
                globalExclusions: action.payload
            };
        },
        setWarnWords: (state, action: PayloadAction<{ [key: string]: string[] }>) => {
            return {
                ...state,
                warnWords: action.payload
            };
        },
        setTableState: (state, action: PayloadAction<TableState>) => {
            const newState = {
                ...state,
                excludedRules: {
                    ...state.excludedRules,
                    tableState: {
                        activeId: action.payload.activeId,
                        pagination: action.payload.pagination ?? state.excludedRules.tableState.pagination,
                        sorting: action.payload.sorting ?? state.excludedRules.tableState.sorting
                    }
                }
            };
            setLocalStorageItem('TableState_PersonalizationSettings_GlobalExcludedRulesTable', newState.excludedRules.tableState);
            return newState;
        },
        setInactiveRulesTableState: (state, action: PayloadAction<TableState>) => {
            const newState = {
                ...state,
                inactiveRules: {
                    ...state.inactiveRules,
                    tableState: {
                        activeId: action.payload.activeId,
                        pagination: action.payload.pagination ?? state.inactiveRules.tableState.pagination,
                        sorting: action.payload.sorting ?? state.inactiveRules.tableState.sorting
                    }
                }
            };
            setLocalStorageItem('TableState_PersonalizationSettings_GlobalInactiveRulesTable', newState.inactiveRules.tableState);
            return newState;
        },
        setFormState: (state, action: PayloadAction<FormAction>) => {
            switch (action.payload.type) {
                case 'OPEN_CREATE_FORM':
                    return {
                        ...state,
                        excludedRules: {
                            ...state.excludedRules,
                            formState: {
                                ...state.excludedRules.formState,
                                openDialog: true,
                                formType: 'create'
                            }
                        }
                    };
                case 'OPEN_EDIT_FORM':
                    return {
                        ...state,
                        excludedRules: {
                            ...state.excludedRules,
                            formState: {
                                ...state.excludedRules.formState,
                                openDialog: true,
                                formType: 'edit'
                            }
                        }
                    };
                case 'CLOSE_FORM':
                    return {
                        ...state,
                        excludedRules: {
                            ...state.excludedRules,
                            currentSelectedRule: null,
                            formState: {
                                ...state.excludedRules.formState,
                                openDialog: false,
                                openDiscardDialog: false,
                                edited: false
                            }
                        }
                    };
                case 'FORM_EDITED':
                    return {
                        ...state,
                        excludedRules: {
                            ...state.excludedRules,
                            formState: {
                                ...state.excludedRules.formState,
                                edited: true
                            }
                        }
                    };
                case 'FORM_RESETED':
                    return {
                        ...state,
                        excludedRules: {
                            ...state.excludedRules,
                            formState: {
                                ...state.excludedRules.formState,
                                edited: false
                            }
                        }
                    };
                case 'OPEN_DISCARD_DIALOG':
                    return {
                        ...state,
                        excludedRules: {
                            ...state.excludedRules,
                            formState: {
                                ...state.excludedRules.formState,
                                edited: true,
                                openDiscardDialog: true
                            }
                        }
                    };
                case 'CLOSE_DISCARD_DIALOG':
                    return {
                        ...state,
                        excludedRules: {
                            ...state.excludedRules,
                            formState: {
                                ...state.excludedRules.formState,
                                openDiscardDialog: false
                            }
                        }
                    };
                default:
                    return state;
            }
        },
        setInactiveRulesFormState: (state, action: PayloadAction<FormAction>) => {
            switch (action.payload.type) {
                case 'OPEN_CREATE_FORM':
                    return {
                        ...state,
                        inactiveRules: {
                            ...state.inactiveRules,
                            formState: {
                                ...state.inactiveRules.formState,
                                openDialog: true,
                                formType: 'create'
                            }
                        }
                    };
                case 'OPEN_EDIT_FORM':
                    return {
                        ...state,
                        inactiveRules: {
                            ...state.inactiveRules,
                            formState: {
                                ...state.inactiveRules.formState,
                                openDialog: true,
                                formType: 'edit'
                            }
                        }
                    };
                case 'CLOSE_FORM':
                    return {
                        ...state,
                        inactiveRules: {
                            ...state.inactiveRules,
                            currentSelectedRule: null,
                            formState: {
                                ...state.inactiveRules.formState,
                                openDialog: false,
                                openDiscardDialog: false,
                                edited: false
                            }
                        }
                    };
                case 'FORM_EDITED':
                    return {
                        ...state,
                        inactiveRules: {
                            ...state.inactiveRules,
                            formState: {
                                ...state.inactiveRules.formState,
                                edited: true
                            }
                        }
                    };
                case 'FORM_RESETED':
                    return {
                        ...state,
                        inactiveRules: {
                            ...state.inactiveRules,
                            formState: {
                                ...state.inactiveRules.formState,
                                edited: false
                            }
                        }
                    };
                case 'OPEN_DISCARD_DIALOG':
                    return {
                        ...state,
                        inactiveRules: {
                            ...state.inactiveRules,
                            formState: {
                                ...state.inactiveRules.formState,
                                edited: true,
                                openDiscardDialog: true
                            }
                        }
                    };
                case 'CLOSE_DISCARD_DIALOG':
                    return {
                        ...state,
                        inactiveRules: {
                            ...state.inactiveRules,
                            formState: {
                                ...state.inactiveRules.formState,
                                openDiscardDialog: false
                            }
                        }
                    };
                default:
                    return state;
            }
        },
        setCurrentSelectedRule: (state, action: PayloadAction<string | null>) => {
            return {
                ...state,
                excludedRules: {
                    ...state.excludedRules,
                    currentSelectedRule: action.payload
                }
            };
        },
        setCurrentSelectedInactiveRule: (state, action: PayloadAction<string | null>) => {
            return {
                ...state,
                inactiveRules: {
                    ...state.inactiveRules,
                    currentSelectedRule: action.payload
                }
            };
        },
        setEditingRule: (state, action: PayloadAction<string>) => {
            return {
                ...state,
                editingRule: action.payload
            };
        },
        toggleShowEditorOpenError: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                showEditorOpenError: action.payload
            };
        },
    }
});

export const {
    setIsLoading,
    setGlobalExclusions,
    setWarnWords,
    setTableState,
    setInactiveRulesTableState,
    setFormState,
    setInactiveRulesFormState,
    setCurrentSelectedRule,
    setCurrentSelectedInactiveRule,
    setEditingRule,
    toggleShowEditorOpenError,
} = globalExclusionsSlice.actions;

export default globalExclusionsSlice;
