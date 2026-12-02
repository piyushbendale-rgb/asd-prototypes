import { setWindowItem } from '@/store/windowStore';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product, SearchProducts } from '@/models/SearchProducts';
import { RecommendationProductType, SelectedProductType, CategoryType } from '@/models/BundleRecommendationProfiles';

type BundleRecommendationProductsState = {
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

const initialState: BundleRecommendationProductsState = {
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

const bundleRecommendationProductsSlice = createSlice({
    name: 'bundleRecommendationProductsState',
    initialState,
    reducers: {
        setIsSelectedProductLoadingState: (state: BundleRecommendationProductsState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isSelectedProductLoading: action.payload
            };
        },
        setSelectedProduct: (state: BundleRecommendationProductsState, action: PayloadAction<SelectedProductType | null>) => {
            return {
                ...state,
                selectedProduct: action.payload
            };
        },
        setSeedProduct: (state: BundleRecommendationProductsState, action: PayloadAction<Product | null>) => {
            return {
                ...state,
                seedProduct: action.payload,
            };
        },
        setPreviewCategories: (state: BundleRecommendationProductsState, action: PayloadAction<string[]>) => {
            return {
                ...state,
                previewCategories: action.payload,
            };
        },
        setPreviewBrands: (state: BundleRecommendationProductsState, action: PayloadAction<string[]>) => {
            return {
                ...state,
                previewBrands: action.payload,
            };
        },
        setPreviewSearchTerm: (state: BundleRecommendationProductsState, action: PayloadAction<string>) => {
            return {
                ...state,
                previewSearchTerm: action.payload,
            };
        },
        setRecommendedProducts: (_state: BundleRecommendationProductsState, action: PayloadAction<RecommendationProductType[]>) => {
            setWindowItem('bundleRecommendationsRecommendedProducts', action.payload);
        },
        setIsRecommendedProductsLoadingState: (state: BundleRecommendationProductsState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isRecommendedProductsLoading: action.payload
            };
        },
        setIsRecommendedProductsErrorState: (state: BundleRecommendationProductsState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isRecommendedProductsError: action.payload
            };
        },
        setSearchProducts: (_state: BundleRecommendationProductsState, action: PayloadAction<SearchProducts>) => {
            setWindowItem('bundleRecommendationsSearchProducts', action.payload);
        },
        setIsSearchProductsLoadingState: (state: BundleRecommendationProductsState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isSearchProductLoading: action.payload
            };
        },
        setFindProducts: (_state: BundleRecommendationProductsState, action: PayloadAction<SearchProducts>) => {
            setWindowItem('bundleRecommendationsFindProducts', action.payload);
        },
        setIsFindProductsLoadingState: (state: BundleRecommendationProductsState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isFindProductsLoading: action.payload
            };
        },
        resetBundleRecommendationProductsState: () => {
            return initialState;
        },
        setSeedProductCategories: (state, action: PayloadAction<CategoryType[]>) => ({
            ...state,
            seedProductCategories: action.payload,
        }),
        setSearchCrossSellTerms: (state: BundleRecommendationProductsState, action: PayloadAction<string[]>) => {
            return {
                ...state,
                searchCrossSellTerms: action.payload,
            };
        },
        setPreviewSearchTerms: (state: BundleRecommendationProductsState, action: PayloadAction<string[]>) => {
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
    resetBundleRecommendationProductsState,
    setSeedProductCategories,
    setSearchCrossSellTerms,
    setPreviewSearchTerms
} = bundleRecommendationProductsSlice.actions;

export default bundleRecommendationProductsSlice;
