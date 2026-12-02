import { FieldMasking } from '@/models/FieldMasking';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PersonalizationSettings } from '@/models/PersonalizationSettings';
import { ContextualGroups } from '@/models/PersonalizationSettingsContextualGroupings';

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
    { type: 'OPEN_CREATE_FORM' }
    | { type: 'OPEN_EDIT_FORM' }
    | { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' };

type ContextualGroupingsState = {
    fieldMasking: FieldMasking;
    isLoading: boolean;
    contextualGroupings: ContextualGroups | null;
    globalContextualGroupsFormState: FormState;
    currentSelectedGlobalContextualGroup: string | null;
    contextualGroupsCreated: string[];
    matchedProducts: Record<string, string[]> | null;
    matchingProductsCount: number | null;
    editingRule: string;
    showEditorOpenError: boolean;
}

const initialState: ContextualGroupingsState = {
    fieldMasking: {
        read: {
            fields: 'contextualGroupings'
        },
        update: {
            fields: 'contextualGroupings',
            updateMask: 'contextualGroupings'
        }
    },
    isLoading: true,
    contextualGroupings: null,
    globalContextualGroupsFormState: {
        openDialog: false,
        openDiscardDialog: false,
        formType: 'create',
        edited: false
    },
    currentSelectedGlobalContextualGroup: null,
    contextualGroupsCreated: [],
    matchedProducts: null,
    matchingProductsCount: null,
    editingRule: '',
    showEditorOpenError: false,
};

const contextualGroupingsSlice = createSlice({
    name: 'personalizationSettingsContextualGroupingsState',
    initialState,
    reducers: {
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setContextualGroupings: (state, action: PayloadAction<ContextualGroups>) => {
            return {
                ...state,
                contextualGroupings: action.payload
            };
        },
        setContextualGroupsCreated: (state, action: PayloadAction<string[]>) => {
            return {
                ...state,
                contextualGroupsCreated: action.payload
            };
        },
        setFormState: (state, action: PayloadAction<FormAction>) => {
            switch (action.payload.type) {
                case 'OPEN_CREATE_FORM':
                    return {
                        ...state,
                        globalContextualGroupsFormState: {
                            ...state.globalContextualGroupsFormState,
                            openDialog: true,
                            formType: 'create'
                        }
                    };
                case 'OPEN_EDIT_FORM':
                    return {
                        ...state,
                        globalContextualGroupsFormState: {
                            ...state.globalContextualGroupsFormState,
                            openDialog: true,
                            formType: 'edit'
                        }
                    };
                case 'CLOSE_FORM':
                    return {
                        ...state,
                        currentSelectedGlobalContextualGroup: null,
                        matchingProductsCount: null,
                        matchedProducts: null,
                        globalContextualGroupsFormState: {
                            ...state.globalContextualGroupsFormState,
                            openDiscardDialog: false,
                            openDialog: false,
                            edited: false
                        }
                    };
                case 'FORM_EDITED':
                    return {
                        ...state,
                        globalContextualGroupsFormState: {
                            ...state.globalContextualGroupsFormState,
                            edited: true
                        }
                    };
                case 'FORM_RESETED':
                    return {
                        ...state,
                        globalContextualGroupsFormState: {
                            ...state.globalContextualGroupsFormState,
                            edited: false
                        }
                    };
                case 'OPEN_DISCARD_DIALOG':
                    return {
                        ...state,
                        globalContextualGroupsFormState: {
                            ...state.globalContextualGroupsFormState,
                            edited: true,
                            openDiscardDialog: true,
                        },
                    };
                case 'CLOSE_DISCARD_DIALOG':
                    return {
                        ...state,
                        globalContextualGroupsFormState: {
                            ...state.globalContextualGroupsFormState,
                            edited: true,
                            openDiscardDialog: false,
                        },
                    };
                default:
                    return state;
            }
        },
        setCurrentSelectedContextualGroup: (state, action: PayloadAction<string>) => {
            return {
                ...state,
                currentSelectedGlobalContextualGroup: action.payload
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
    },
});

export const {
    setIsLoadingState,
    setFormState,
    setContextualGroupings,
    setContextualGroupsCreated,
    setCurrentSelectedContextualGroup,
    setEditingRule,
    toggleShowEditorOpenError,
} = contextualGroupingsSlice.actions;

export default contextualGroupingsSlice;
