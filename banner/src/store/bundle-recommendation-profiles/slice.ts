import TableState from '@/models/TableState';
import { setLocalStorageItem } from '@/utils/localStorage';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import CursorPaginationState from '@/models/CursorPaginationState';
import { BundleRecTypes } from '@/enums/bundle-recommendation-types';
import { BundleRecommendationProfile } from '@/models/BundleRecommendationProfiles';
import { SiteRecommendationTemplate, SiteRecommendationTemplateParameter } from '@/models/SiteRecommendationTemplate';

export type RecType = 'SESSION_BUNDLE' | 'CROSS_SELL_BUNDLE' | 'CART_CROSS_SELL_BUNDLE' | 'TRENDING_BUNDLE' | 'HAND_PICKED_BUNDLE' | 'CUSTOM_BUNDLE' | 'SEARCH_CROSS_SELL_BUNDLE'

type SelectProfileFormState = {
    open: boolean;
    edited: boolean;
    openDiscardDialog: boolean;
};

type ProfileEditorFormState = {
    open: boolean;
    mode: 'create' | 'edit';
    edited: boolean;
    openDiscardDialog: boolean;
};

export type FormAction =
    { type: 'OPEN_SELECT_FORM' } |
    { type: 'CLOSE_SELECT_PROFILE_FORM' } |
    { type: 'SELECT_PROFILE_FORM_EDITED' } |
    { type: 'SELECT_PROFILE_FORM_RESETED' } |
    { type: 'OPEN_SELECT_PROFILE_FORM_DISCARD_DIALOG' } |
    { type: 'CLOSE_SELECT_PROFILE_FORM_DISCARD_DIALOG' } |
    { type: 'OPEN_PROFILE_EDITOR' } |
    { type: 'OPEN_EDIT_PROFILE_EDITOR' } |
    { type: 'CLOSE_PROFILE_EDITOR_FORM' } |
    { type: 'CLOSE_PROFILE_EDITOR' } |
    { type: 'PROFILE_EDITOR_FORM_EDITED' } |
    { type: 'PROFILE_EDITOR_FORM_RESETED' } |
    { type: 'OPEN_PROFILE_EDITOR_FORM_DISCARD_DIALOG' } |
    { type: 'CLOSE_PROFILE_EDITOR_FORM_DISCARD_DIALOG' } |
    { type: 'OPEN_SYNC_DOTDIGITAL_DIALOG' } |
    { type: 'CLOSE_SYNC_DOTDIGITAL_DIALOG' };

type bundleRecommendationProfilesState = {
    recommendations: BundleRecommendationProfile[];
    currentRecommendation: BundleRecommendationProfile | null;
    createDraft: BundleRecommendationProfile | null;
    isLoading: boolean;
    selectProfileFormState: SelectProfileFormState;
    profileEditorFormState: ProfileEditorFormState;
    tableState: TableState;
    openDiscardDialog: boolean;
    openDiscardDialogWhenClickedOnName: boolean;
    recTypes: Record<RecType, string>;
    recommendationTemplates: SiteRecommendationTemplate[];
    selectedTemplateParameters: Record<string, SiteRecommendationTemplateParameter[]>;
    selectedCategory: string | null;
    selectedBrand: string | null;
    cursorPaginationState: CursorPaginationState;
}

const initialState: bundleRecommendationProfilesState = {
    recommendations: [],
    currentRecommendation: null,
    createDraft: null,
    isLoading: true,
    selectProfileFormState: {
        open: false,
        edited: false,
        openDiscardDialog: false,
    },
    profileEditorFormState: {
        open: false,
        mode: 'create',
        edited: false,
        openDiscardDialog: false,
    },
    tableState: {
        pagination: {
            pageIndex: 0,
            pageSize: 10,
        },
        activeId: null,
        sorting: []
    },
    openDiscardDialog: false,
    openDiscardDialogWhenClickedOnName: false,
    recTypes: {
        CROSS_SELL_BUNDLE: BundleRecTypes.CROSS_SELL_BUNDLE,
        CART_CROSS_SELL_BUNDLE: BundleRecTypes.CART_CROSS_SELL_BUNDLE,
        SEARCH_CROSS_SELL_BUNDLE: BundleRecTypes.SEARCH_CROSS_SELL_BUNDLE,
        SESSION_BUNDLE: BundleRecTypes.SESSION_BUNDLE,
        TRENDING_BUNDLE: BundleRecTypes.TRENDING_BUNDLE,
        CUSTOM_BUNDLE: BundleRecTypes.CUSTOM_BUNDLE,
        HAND_PICKED_BUNDLE: BundleRecTypes.HAND_PICKED_BUNDLE
    },
    recommendationTemplates: [],
    selectedTemplateParameters: {},
    selectedCategory: null,
    selectedBrand: null,
    // the bundle-recs backend doesn't support pagination yet - so this is only provisioned ahead of time,
    // the whole list comes back in one go and nextPageToken stays null
    // once the backend starts paginating, this already carries the cursor without any change here
    cursorPaginationState: {
        pageSize: 250,   // based on server side limit for now
        nextPageToken: null
    }
};

const BundleRecommendationProfilesSlice = createSlice({
    name: 'bundleRecommendationProfilesState',
    initialState,
    reducers: {
        setRecommendations: (state: bundleRecommendationProfilesState, action: PayloadAction<BundleRecommendationProfile[]>) => {
            return {
                ...state,
                recommendations: action.payload.sort((a, b) => a.updatedAt! < b.updatedAt! ? 1 : -1),
            };
        },
        setCurrentRecommendation: (state: bundleRecommendationProfilesState, action: PayloadAction<BundleRecommendationProfile | null>) => {
            return {
                ...state,
                currentRecommendation: action.payload
            };
        },
        setOpenDiscardDialogWhenClickedOnName: (state: bundleRecommendationProfilesState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                openDiscardDialogWhenClickedOnName: action.payload
            };
        },
        setIsLoadingState: (state: bundleRecommendationProfilesState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setTableState: (state: bundleRecommendationProfilesState, action: PayloadAction<TableState>) => {
            const newState = {
                ...state,
                tableState: {
                    activeId: action.payload.activeId,
                    pagination: action.payload.pagination ?? state.tableState.pagination,
                    sorting: action.payload.sorting ?? state.tableState.sorting
                }
            };
            setLocalStorageItem('TableState_BundleRecommendationProfiles', newState.tableState);
            return newState;
        },
        setFormState: (state, action: PayloadAction<FormAction>) => {
            switch (action.payload.type) {
                case 'OPEN_SELECT_FORM':
                    return {
                        ...state,
                        currentRecommendation: null,
                        createDraft: null,
                        selectProfileFormState: {
                            open: true,
                            edited: false,
                            openDiscardDialog: false
                        }
                    };
                case 'SELECT_PROFILE_FORM_EDITED':
                    return {
                        ...state,
                        selectProfileFormState: {
                            ...state.selectProfileFormState,
                            edited: true
                        }
                    };
                case 'SELECT_PROFILE_FORM_RESETED':
                    return {
                        ...state,
                        selectProfileFormState: {
                            ...state.selectProfileFormState,
                            edited: false
                        }
                    };
                case 'OPEN_SELECT_PROFILE_FORM_DISCARD_DIALOG':
                    return {
                        ...state,
                        selectProfileFormState: {
                            ...state.selectProfileFormState,
                            openDiscardDialog: true
                        }
                    };
                case 'CLOSE_SELECT_PROFILE_FORM_DISCARD_DIALOG':
                    return {
                        ...state,
                        selectProfileFormState: {
                            ...state.selectProfileFormState,
                            openDiscardDialog: false
                        }
                    };
                case 'CLOSE_SELECT_PROFILE_FORM':
                    return {
                        ...state,
                        createDraft: null,
                        selectProfileFormState: {
                            open: false,
                            edited: false,
                            openDiscardDialog: false
                        }
                    };
                case 'OPEN_PROFILE_EDITOR':
                    return {
                        ...state,
                        selectProfileFormState: {
                            ...state.selectProfileFormState,
                            open: false
                        },
                        profileEditorFormState: {
                            ...state.profileEditorFormState,
                            open: true,
                            mode: 'create',
                            edited: false
                        }
                    };
                case 'OPEN_EDIT_PROFILE_EDITOR':
                    return {
                        ...state,
                        createDraft: null,
                        selectProfileFormState: {
                            ...state.selectProfileFormState,
                            open: false
                        },
                        profileEditorFormState: {
                            ...state.profileEditorFormState,
                            open: true,
                            mode: 'edit',
                            edited: false
                        }
                    };
                case 'CLOSE_PROFILE_EDITOR':
                    return {
                        ...state,
                        selectProfileFormState: {
                            ...state.selectProfileFormState,
                            open: state.profileEditorFormState.mode === 'create'
                        },
                        profileEditorFormState: {
                            ...state.profileEditorFormState,
                            open: false,
                            edited: false
                        },
                        searchProducts: null,
                        recommendedProducts: null,
                        selectedProduct: null,
                        seedProduct: null,
                    };
                case 'CLOSE_PROFILE_EDITOR_FORM':
                    return {
                        ...state,
                        openSyncDotDigitalDialog: false,
                        openDiscardDialogWhenClickedOnName: false,
                        isSearchProductLoading: false,
                        isSelectedProductLoading: false,
                        isSelectedProductError: false,
                        isRecommendedProductsLoading: false,
                        isRecommendedProductsError: false,
                        searchProducts: null,
                        currentRecommendation: null,
                        recommendedProducts: null,
                        selectedProduct: null,
                        seedProduct: null,
                        createDraft: null,
                        profileEditorFormState: {
                            ...state.profileEditorFormState,
                            open: false,
                            edited: false,
                            openDiscardDialog: false
                        }
                    };
                case 'PROFILE_EDITOR_FORM_EDITED':
                    return {
                        ...state,
                        profileEditorFormState: {
                            ...state.profileEditorFormState,
                            edited: true
                        }
                    };
                case 'PROFILE_EDITOR_FORM_RESETED':
                    return {
                        ...state,
                        profileEditorFormState: {
                            ...state.profileEditorFormState,
                            edited: false
                        }
                    };
                case 'OPEN_PROFILE_EDITOR_FORM_DISCARD_DIALOG':
                    return {
                        ...state,
                        profileEditorFormState: {
                            ...state.profileEditorFormState,
                            openDiscardDialog: true
                        }
                    };
                case 'CLOSE_PROFILE_EDITOR_FORM_DISCARD_DIALOG':
                    return {
                        ...state,
                        profileEditorFormState: {
                            ...state.profileEditorFormState,
                            openDiscardDialog: false
                        }
                    };
                case 'OPEN_SYNC_DOTDIGITAL_DIALOG':
                    return {
                        ...state,
                        openSyncDotDigitalDialog: true
                    };
                case 'CLOSE_SYNC_DOTDIGITAL_DIALOG':
                    return {
                        ...state,
                        openSyncDotDigitalDialog: false
                    };
                default:
                    return state;
            }
        },
        setSiteRecommendationTemplates: (state, action: PayloadAction<SiteRecommendationTemplate[]>) => {
            return {
                ...state,
                recommendationTemplates: action.payload
            };
        },
        setSelectedTemplateParameters: (state, action: PayloadAction<{ templateName: string, params: SiteRecommendationTemplateParameter[] }>) => {
            return {
                ...state,
                selectedTemplateParameters: {
                    ...state.selectedTemplateParameters,
                    [action.payload.templateName]: action.payload.params
                }
            };
        },
        setSelectedCategory: (state, action: PayloadAction<string>) => {
            return {
                ...state,
                selectedCategory: action.payload
            };
        },
        setSelectedBrand: (state, action: PayloadAction<string>) => {
            return {
                ...state,
                selectedBrand: action.payload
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
        setCreateDraft: (state, action: PayloadAction<BundleRecommendationProfile | null>) => {
            return {
                ...state,
                createDraft: action.payload,
            };
        },
    }
});

export const {
    setRecommendations,
    setCurrentRecommendation,
    setIsLoadingState,
    setTableState,
    setFormState,
    setOpenDiscardDialogWhenClickedOnName,
    setSiteRecommendationTemplates,
    setSelectedTemplateParameters,
    setSelectedCategory,
    setSelectedBrand,
    setCursorPaginationState,
    setCreateDraft
} = BundleRecommendationProfilesSlice.actions;

export default BundleRecommendationProfilesSlice;
