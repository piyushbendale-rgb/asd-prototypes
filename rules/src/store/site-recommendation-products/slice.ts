import { setWindowItem } from '@/store/windowStore';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product, SearchProducts } from '@/models/SearchProducts';
import { RecommendationProductType, SelectedProductType, CategoryType } from '@/models/SiteRecommendationProfiles';

type SiteRecommendationProductsState = {
    isSearchProductLoading: boolean;
    isFindProductsLoading: boolean;
    isSelectedProductLoading: boolean;
    isRecommendedProductsLoading: boolean;
    isRecommendedProductsError: boolean;
    searchProducts: SearchProducts | null;
    recommendedProducts: RecommendationProductType[] | null;
    selectedProduct: SelectedProductType | null;
    seedProduct: Product | null;
    previewCategories: string[];
    previewBrands: string[];
    previewSearchTerm?: string;
    seedProductCategories: CategoryType[];
    searchCrossSellTerms: string[];
    previewSearchTerms: string[];
}

const initialState: SiteRecommendationProductsState = {
    isSearchProductLoading: false,
    isFindProductsLoading: true,
    isSelectedProductLoading: false,
    isRecommendedProductsLoading: false,
    isRecommendedProductsError: false,
    searchProducts: null,
    selectedProduct: null,
    seedProduct: null,
    recommendedProducts: null,
    previewCategories: [],
    previewBrands: [],
    previewSearchTerm: '',
    seedProductCategories: [],
    searchCrossSellTerms: [],
    previewSearchTerms: [],
};

const siteRecommendationProductsSlice = createSlice({
    name: 'siteRecommendationProductsState',
    initialState,
    reducers: {
        setIsSelectedProductLoadingState: (state: SiteRecommendationProductsState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isSelectedProductLoading: action.payload
            };
        },
        setSelectedProduct: (state: SiteRecommendationProductsState, action: PayloadAction<SelectedProductType | null>) => {
            return {
                ...state,
                selectedProduct: action.payload
            };
        },
        setSeedProduct: (state: SiteRecommendationProductsState, action: PayloadAction<Product | null>) => {
            return {
                ...state,
                seedProduct: action.payload,
            };
        },
        setPreviewCategories: (state: SiteRecommendationProductsState, action: PayloadAction<string[]>) => {
            return {
                ...state,
                previewCategories: action.payload,
            };
        },
        setPreviewBrands: (state: SiteRecommendationProductsState, action: PayloadAction<string[]>) => {
            return {
                ...state,
                previewBrands: action.payload,
            };
        },
        setPreviewSearchTerm: (state: SiteRecommendationProductsState, action: PayloadAction<string>) => {
            return {
                ...state,
                previewSearchTerm: action.payload,
            };
        },
        setRecommendedProducts: (_state: SiteRecommendationProductsState, action: PayloadAction<RecommendationProductType[]>) => {
            setWindowItem('siteRecommendationsRecommendedProducts', action.payload);
        },
        setIsRecommendedProductsLoadingState: (state: SiteRecommendationProductsState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isRecommendedProductsLoading: action.payload
            };
        },
        setIsRecommendedProductsErrorState: (state: SiteRecommendationProductsState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isRecommendedProductsError: action.payload
            };
        },
        setSearchProducts: (_state: SiteRecommendationProductsState, action: PayloadAction<SearchProducts>) => {
            setWindowItem('siteRecommendationsSearchProducts', action.payload);
        },
        setIsSearchProductsLoadingState: (state: SiteRecommendationProductsState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isSearchProductLoading: action.payload
            };
        },
        setFindProducts: (_state: SiteRecommendationProductsState, action: PayloadAction<SearchProducts>) => {
            setWindowItem('siteRecommendationsFindProducts', action.payload);
        },
        setIsFindProductsLoadingState: (state: SiteRecommendationProductsState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isFindProductsLoading: action.payload
            };
        },
        resetSiteRecommendationProductsState: () => {
            return initialState;
        },
        setSeedProductCategories: (state, action: PayloadAction<CategoryType[]>) => ({
            ...state,
            seedProductCategories: action.payload,
        }),
        setSearchCrossSellTerms: (state: SiteRecommendationProductsState, action: PayloadAction<string[]>) => {
            return {
                ...state,
                searchCrossSellTerms: action.payload,
            };
        },
        setPreviewSearchTerms: (state: SiteRecommendationProductsState, action: PayloadAction<string[]>) => {
            return {
                ...state,
                previewSearchTerms: action.payload,
            };
        },
    }
});

export const {
    setSearchProducts,
    setFindProducts,
    setSelectedProduct,
    setIsSelectedProductLoadingState,
    setIsSearchProductsLoadingState,
    setIsFindProductsLoadingState,
    setIsRecommendedProductsLoadingState,
    setIsRecommendedProductsErrorState,
    setSeedProduct,
    setPreviewCategories,
    setPreviewBrands,
    setPreviewSearchTerm,
    setRecommendedProducts,
    resetSiteRecommendationProductsState,
    setSeedProductCategories,
    setSearchCrossSellTerms,
    setPreviewSearchTerms
} = siteRecommendationProductsSlice.actions;

export default siteRecommendationProductsSlice;
