import TableState from '@/models/TableState';
import { setLocalStorageItem } from '@/utils/localStorage';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product, SearchProducts } from '@/models/SearchProducts';
import { EmailRecTypes } from '@/enums/email-recommendation-types';
import CursorPaginationState from '@/models/CursorPaginationState';
import { MarketingAutomationProvider, EmailRecommendationProfile, RecommendationProductType, SelectedProductType, ProductCardTag } from '@/models/EmailRecommendationProfiles';

export type RecType = 'BUNDLE' | 'CROSS_SELL' | 'SIMILAR' | 'CART_CROSS_SELL' | 'PERSONAL' | 'SESSION' | 'RECENTLY_VIEWED' | 'TRENDING' | 'CUSTOM' | 'HAND_PICKED';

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

type EmailRecommendationProfilesState = {
    recommendations: EmailRecommendationProfile[];
    currentRecommendation: EmailRecommendationProfile | null;
    createDraft: EmailRecommendationProfile | null;
    isLoading: boolean;
    selectProfileFormState: SelectProfileFormState;
    profileEditorFormState: ProfileEditorFormState;
    tableState: TableState;
    openSyncDotDigitalDialog: boolean;
    openDiscardDialogWhenClickedOnName: boolean;
    marketingAutomationProviders: MarketingAutomationProvider[];
    isSearchProductLoading: boolean;
    isSelectedProductLoading: boolean;
    isSelectedProductError: boolean;
    isRecommendedProductsLoading: boolean;
    isRecommendedProductsError: boolean;
    isProductCardTagsLoading: boolean;
    searchProducts: SearchProducts | null;
    recommendedProducts: RecommendationProductType[] | null;
    selectedProduct: SelectedProductType | null;
    seedProduct: Product | null;
    productCardTags: ProductCardTag[];
    integrationInstructions: {
        email: string;
        productImage: string;
        productLink: string;
    };
    isIntegrationsInstructionsLoading: boolean;
    isIntegrationsInstructionsError: boolean;
    isTestPreviewLoading: boolean;
    isTestPreviewError: boolean;
    testPreviewHtml: string | null;
    testPreviewDialogOpen: boolean;
    recTypes: Record<RecType, string>;
    cursorPaginationState: CursorPaginationState;
}

const initialState: EmailRecommendationProfilesState = {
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
    openSyncDotDigitalDialog: false,
    openDiscardDialogWhenClickedOnName: false,
    marketingAutomationProviders: [],
    isSearchProductLoading: false,
    isSelectedProductLoading: false,
    isSelectedProductError: false,
    isRecommendedProductsLoading: false,
    isRecommendedProductsError: false,
    isProductCardTagsLoading: true,
    searchProducts: null,
    selectedProduct: null,
    seedProduct: null,
    recommendedProducts: null,
    productCardTags: [],
    integrationInstructions: {
        email: '',
        productImage: '',
        productLink: ''
    },
    isIntegrationsInstructionsError: false,
    isIntegrationsInstructionsLoading: false,
    isTestPreviewLoading: false,
    isTestPreviewError: false,
    testPreviewHtml: null,
    testPreviewDialogOpen: false,
    recTypes: {
        CROSS_SELL: EmailRecTypes.CROSS_SELL,
        SIMILAR: EmailRecTypes.SIMILAR,
        CART_CROSS_SELL: EmailRecTypes.CART_CROSS_SELL,
        PERSONAL: EmailRecTypes.PERSONAL,
        SESSION: EmailRecTypes.SESSION,
        RECENTLY_VIEWED: EmailRecTypes.RECENTLY_VIEWED,
        TRENDING: EmailRecTypes.TRENDING,
        CUSTOM: EmailRecTypes.CUSTOM,
        BUNDLE: EmailRecTypes.BUNDLE,
        HAND_PICKED: EmailRecTypes.HAND_PICKED
    },
    // the email-recs backend doesn't support pagination yet - so this is only provisioned ahead of time,
    // the whole list comes back in one go and nextPageToken stays null
    // once the backend starts paginating, this already carries the cursor without any change here
    cursorPaginationState: {
        pageSize: 250,   // based on server side limit for now
        nextPageToken: null
    }
};

const emailRecommendationProfilesSlice = createSlice({
    name: 'emailRecommendationProfilesState',
    initialState,
    reducers: {
        setRecommendations: (state: EmailRecommendationProfilesState, action: PayloadAction<EmailRecommendationProfile[]>) => {
            return {
                ...state,
                recommendations: action.payload.sort((a, b) => a.updatedAt! < b.updatedAt! ? 1 : -1),
            };
        },
        setCurrentRecommendation: (state: EmailRecommendationProfilesState, action: PayloadAction<EmailRecommendationProfile | null>) => {
            return {
                ...state,
                currentRecommendation: action.payload
            };
        },
        setOpenDiscardDialogWhenClickedOnName: (state: EmailRecommendationProfilesState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                openDiscardDialogWhenClickedOnName: action.payload
            };
        },
        setIsTestPreviewLoadingState: (state: EmailRecommendationProfilesState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isTestPreviewLoading: action.payload
            };
        },
        setIsTestPreviewErrorState: (state: EmailRecommendationProfilesState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isTestPreviewError: action.payload
            };
        },
        setIsLoadingState: (state: EmailRecommendationProfilesState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setIsSelectedProductLoadingState: (state: EmailRecommendationProfilesState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isSelectedProductLoading: action.payload
            };
        },
        setIsSelectedProductErrorState: (state: EmailRecommendationProfilesState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isSelectedProductError: action.payload
            };
        },
        setIsIntegrationInstructionsLoadingState: (state: EmailRecommendationProfilesState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isIntegrationsInstructionsLoading: action.payload
            };
        },
        setIsIntegrationInstructionsErrorState: (state: EmailRecommendationProfilesState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isIntegrationsInstructionsError: action.payload
            };
        },
        setIsSearchProductsLoadingState: (state: EmailRecommendationProfilesState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isSearchProductLoading: action.payload
            };
        },
        setIsRecommendedProductsLoadingState: (state: EmailRecommendationProfilesState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isRecommendedProductsLoading: action.payload
            };
        },
        setIsRecommendedProductsErrorState: (state: EmailRecommendationProfilesState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isRecommendedProductsError: action.payload
            };
        },
        setSearchProducts: (state: EmailRecommendationProfilesState, action: PayloadAction<SearchProducts>) => {
            return {
                ...state,
                searchProducts: action.payload,
            };
        },
        setRecommendedProducts: (state: EmailRecommendationProfilesState, action: PayloadAction<RecommendationProductType[]>) => {
            return {
                ...state,
                recommendedProducts: action.payload,
            };
        },
        setSeedProduct: (state: EmailRecommendationProfilesState, action: PayloadAction<Product>) => {
            return {
                ...state,
                seedProduct: action.payload,
            };
        },
        setSelectedProduct: (state: EmailRecommendationProfilesState, action: PayloadAction<SelectedProductType | null>) => {
            return {
                ...state,
                selectedProduct: action.payload
            };
        },
        setTableState: (state: EmailRecommendationProfilesState, action: PayloadAction<TableState>) => {
            const newState = {
                ...state,
                tableState: {
                    activeId: action.payload.activeId,
                    pagination: action.payload.pagination ?? state.tableState.pagination,
                    sorting: action.payload.sorting ?? state.tableState.sorting
                }
            };
            setLocalStorageItem('TableState_EmailRecommendationProfiles', newState.tableState);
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
        setCreateDraft: (state, action: PayloadAction<EmailRecommendationProfile | null>) => {
            return {
                ...state,
                createDraft: action.payload,
            };
        },
        setMarketingAutomationProviders: (state: EmailRecommendationProfilesState, action: PayloadAction<MarketingAutomationProvider[]>) => {
            return {
                ...state,
                marketingAutomationProviders: action.payload,
            };
        },
        setProductCardTags: (state: EmailRecommendationProfilesState, action: PayloadAction<ProductCardTag[]>) => {
            return {
                ...state,
                productCardTags: action.payload
            };
        },
        setEmailIntegrationInstructions: (state: EmailRecommendationProfilesState, action: PayloadAction<string>) => {
            return {
                ...state,
                integrationInstructions: {
                    ...state.integrationInstructions,
                    email: action.payload
                }
            };
        },
        setSMSIntegrationInstructions: (state: EmailRecommendationProfilesState, action: PayloadAction<{ productLink: string, productImage: string }>) => {
            return {
                ...state,
                integrationInstructions: {
                    ...state.integrationInstructions,
                    productImage: action.payload.productImage,
                    productLink: action.payload.productLink
                }
            };
        },
        setTestPreviewHtml: (state: EmailRecommendationProfilesState, action: PayloadAction<string>) => {
            return {
                ...state,
                testPreviewHtml: action.payload
            };
        },
        setIsProductCardTagsLoading: (state: EmailRecommendationProfilesState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isProductCardTagsLoading: action.payload
            };
        },
        setTestPreviewHtmlDialogOpen: (state: EmailRecommendationProfilesState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                testPreviewDialogOpen: action.payload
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
    }
});

export const {
    setRecommendations,
    setCurrentRecommendation,
    setIsLoadingState,
    setTableState,
    setFormState,
    setSearchProducts,
    setSelectedProduct,
    setIsSelectedProductErrorState,
    setIsSelectedProductLoadingState,
    setIsSearchProductsLoadingState,
    setIsRecommendedProductsLoadingState,
    setIsRecommendedProductsErrorState,
    setMarketingAutomationProviders,
    setSeedProduct,
    setRecommendedProducts,
    setProductCardTags,
    setIsIntegrationInstructionsLoadingState,
    setIsIntegrationInstructionsErrorState,
    setEmailIntegrationInstructions,
    setSMSIntegrationInstructions,
    setOpenDiscardDialogWhenClickedOnName,
    setIsTestPreviewErrorState,
    setIsTestPreviewLoadingState,
    setTestPreviewHtml,
    setIsProductCardTagsLoading,
    setCreateDraft,
    setTestPreviewHtmlDialogOpen,
    setCursorPaginationState
} = emailRecommendationProfilesSlice.actions;

export default emailRecommendationProfilesSlice;
