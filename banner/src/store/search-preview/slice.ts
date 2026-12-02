import { setWindowItem } from '@/store/windowStore';
import { setLocalStorageItem } from '@/utils/localStorage';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Facet, PreviewProducts, Product } from '@/models/PreviewProducts';
import { SearchPreviewSettingsTypes } from '@/enums/search-preview-navigation-types';
import { SearchPreviewProductFeatures } from '@/enums/search-preview-product-features';

export type ProductCardView = 'advanced' | 'simple';
export type ExperimentalSort = 'discrete-strict' | 'discrete-loose';
export type ProductCardSettings = {
    view?: ProductCardView,
    baseImageUrl?: string;
};

export type ProductFeatures = SearchPreviewProductFeatures.MERCHANDISING
    | SearchPreviewProductFeatures.INTELLISUGGEST_ELEVATIONS
    | SearchPreviewProductFeatures.QUERY_REPLACEMENTS
    | SearchPreviewProductFeatures.SPELL_CORRECTION;

export type SearchPreviewState = {
    siteId: string;
    activeSection: SearchPreviewSettingsTypes | null;
    contentDrawerOpen: boolean;
    facetDrawerOpen: boolean;
    selectedFields: { [field: string]: string };
    selectedFacets: { [facet: string]: { type: string, value: string }[] };
    previewProducts: PreviewProducts,
    applicableFacets: Facet[],
    productCardSettings: ProductCardSettings,
    productFeatures: { [key: string]: { isChecked: boolean } },
    experimentalSorting: ExperimentalSort,
    isViewDetailModalOpen: boolean,
    selectedProduct: Product | null,
    experimentVariationId: string | null,
    isLoading: boolean,
    previewRequestPayload: { [parameter: string]: { key: string, value: string }[] | string },
    facetDisplayState: { [field: string]: { isCollapsed: boolean, isExpanded: boolean } },
    isHybridSearch: boolean;
}

const initialState: SearchPreviewState = {
    siteId: '',
    activeSection: SearchPreviewSettingsTypes.OPTIONS,
    contentDrawerOpen: true,
    facetDrawerOpen: false,
    selectedFields: {},
    selectedFacets: {},
    previewProducts: {} as PreviewProducts,
    applicableFacets: [],
    productCardSettings: {
        view: 'simple',
        baseImageUrl: '',
    },
    productFeatures: {
        [SearchPreviewProductFeatures.MERCHANDISING]: { isChecked: true },
        [SearchPreviewProductFeatures.QUERY_REPLACEMENTS]: { isChecked: true },
    },
    experimentalSorting: 'discrete-strict',
    isViewDetailModalOpen: false,
    selectedProduct: null,
    experimentVariationId: null,
    isLoading: true,
    previewRequestPayload: {
        'q': '',
        'sort': [],
        'filters': [],
        'page': `${1}`,
        'productFeatures': [],
        'experimentalMode': 'discrete-strict',
    },
    facetDisplayState: {},
    isHybridSearch: false,
};

const updateLocalStorage = (newState: SearchPreviewState) => {
    // eslint-disable-next-line no-unused-vars
    const { spellCorrection, intellisuggestElevations, productAwareness, ...otherProductFeatures } = newState.productFeatures;
    const searchPreviewPageState = {
        selectedFields: newState.selectedFields,
        productFeatures: otherProductFeatures,
        experimentalSorting: newState.experimentalSorting,
        productCardSettings: newState.productCardSettings,
        previewRequestPayload: newState.previewRequestPayload,
        facetDisplayState: newState.facetDisplayState
    };
    setLocalStorageItem(`PageState_SearchPreview_${newState.siteId}`, searchPreviewPageState);
};

const searchPreviewSlice = createSlice({
    name: 'searchPreviewState',
    initialState,
    reducers: {
        setActiveSection: (state, action: PayloadAction<SearchPreviewSettingsTypes>) => {
            return {
                ...state,
                activeSection: action.payload,
                contentDrawerOpen: true
            };
        },
        toggleContentDrawer: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                contentDrawerOpen: action.payload,
                ...(!action.payload ? { activeSection: null } : {})
            };
        },
        toggleFacetDrawer: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                facetDrawerOpen: action.payload
            };
        },
        addToSelectedFields: (state, action: PayloadAction<{ field: string, label: string }>) => {
            const newState = {
                ...state,
                selectedFields: {
                    ...state.selectedFields,
                    [action.payload.field]: action.payload.label
                }
            };

            updateLocalStorage(newState);
            return newState;
        },
        removeFromSelectedFields: (state, action: PayloadAction<string>) => {
            const { [action.payload]: _removedField, ...updatedFields } = state.selectedFields;
            const newState = {
                ...state,
                selectedFields: updatedFields
            };

            updateLocalStorage(newState);
            return newState;
        },
        setSelectedFacets: (state, action: PayloadAction<{ [field: string]: { type: string, value: string }[] }>) => {
            return {
                ...state,
                selectedFacets: action.payload
            };
        },
        setPreviewProducts: (state, action: PayloadAction<PreviewProducts>) => {
            const newState = {
                ...state,
                previewProducts: action.payload
            };
            //having this here, like after every api call it will have updated request payload with all transformed keys
            updateLocalStorage(newState);
            return newState;
        },
        setApplicableFacets: (state, action: PayloadAction<Facet[]>) => {
            return {
                ...state,
                applicableFacets: action.payload
            };
        },
        updateProductCardSettings: (state, action: PayloadAction<ProductCardSettings>) => {
            const newState = {
                ...state,
                productCardSettings: {
                    ...state.productCardSettings,
                    ...action.payload,
                }
            };
            updateLocalStorage(newState);
            return newState;
        },
        updateProductFeatures: (state, action: PayloadAction<{ [key: string]: { isChecked: boolean } }>) => {
            return {
                ...state,
                productFeatures: {
                    ...state.productFeatures,
                    ...action.payload
                }
            };
        },
        setExperimentalSorting: (state, action: PayloadAction<ExperimentalSort>) => {
            return {
                ...state,
                experimentalSorting: action.payload
            };
        },
        toggleViewDetailModal: (state, action: PayloadAction<{ isOpen: boolean, product: Product | null }>) => {
            return {
                ...state,
                isViewDetailModalOpen: action.payload.isOpen,
                selectedProduct: action.payload.product,
            };
        },
        setExperimentVariationState: (state, action: PayloadAction<string | null>) => {
            return {
                ...state,
                experimentVariationId: action.payload
            };
        },
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setInitializedSearchPreviewState: (state, action: PayloadAction<{ [key: string]: any }>) => {
            return {
                ...state,
                ...action.payload
            };
        },
        setPreviewRequestPayload: (state, action: PayloadAction<{ [parameter: string]: { key: string, value: string }[] | string }>) => {
            return {
                ...state,
                previewRequestPayload: {
                    ...state.previewRequestPayload,
                    ...action.payload,
                },
            };
        },
        setFacetDisplayState: (state, action: PayloadAction<{ facet: string, facetState: { isCollapsed: boolean, isExpanded: boolean } }>) => {
            const newState = {
                ...state,
                facetDisplayState: {
                    ...state.facetDisplayState,
                    [action.payload.facet]: action.payload.facetState
                },
            };
            updateLocalStorage(newState);
            return newState;
        },
        setIsHybridSearchState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isHybridSearch: action.payload
            };
        },
        setBoostMatchesMap: (_state, action: PayloadAction<Record<string, Set<string>>>) => {
            setWindowItem('preview-boostMatchesMap', action.payload);
        },
        setHardSortMatchesMap: (_state, action: PayloadAction<Record<string, Set<string>>>) => {
            setWindowItem('preview-hardSortMatchesMap', action.payload);
        },
    }
});

export const {
    setActiveSection,
    toggleContentDrawer,
    toggleFacetDrawer,
    addToSelectedFields,
    removeFromSelectedFields,
    setSelectedFacets,
    setPreviewProducts,
    setApplicableFacets,
    updateProductCardSettings,
    updateProductFeatures,
    setExperimentalSorting,
    toggleViewDetailModal,
    setExperimentVariationState,
    setIsLoadingState,
    setInitializedSearchPreviewState,
    setPreviewRequestPayload,
    setFacetDisplayState,
    setIsHybridSearchState,
    setBoostMatchesMap,
    setHardSortMatchesMap,
} = searchPreviewSlice.actions;

export default searchPreviewSlice;
