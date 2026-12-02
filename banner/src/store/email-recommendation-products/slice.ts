import { setWindowItem } from '@/store/windowStore';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product, SearchProducts } from '@/models/SearchProducts';
import { RecommendationProductType, SelectedProductType, CategoryType } from '@/models/EmailRecommendationProfiles';

type EmailRecommendationProductsState = {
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
}

const initialState: EmailRecommendationProductsState = {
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
};

const emailRecommendationProductsSlice = createSlice({
    name: 'emailRecommendationProductsState',
    initialState,
    reducers: {
        setIsSelectedProductLoadingState: (state: EmailRecommendationProductsState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isSelectedProductLoading: action.payload
            };
        },
        setSelectedProduct: (state: EmailRecommendationProductsState, action: PayloadAction<SelectedProductType | null>) => {
            return {
                ...state,
                selectedProduct: action.payload
            };
        },
        setSeedProduct: (state: EmailRecommendationProductsState, action: PayloadAction<Product | null>) => {
            return {
                ...state,
                seedProduct: action.payload,
            };
        },
        setPreviewCategories: (state: EmailRecommendationProductsState, action: PayloadAction<string[]>) => {
            return {
                ...state,
                previewCategories: action.payload,
            };
        },
        setPreviewBrands: (state: EmailRecommendationProductsState, action: PayloadAction<string[]>) => {
            return {
                ...state,
                previewBrands: action.payload,
            };
        },
        setPreviewSearchTerm: (state: EmailRecommendationProductsState, action: PayloadAction<string>) => {
            return {
                ...state,
                previewSearchTerm: action.payload,
            };
        },
        setRecommendedProducts: (_state: EmailRecommendationProductsState, action: PayloadAction<RecommendationProductType[]>) => {
            setWindowItem('emailRecommendationsRecommendedProducts', action.payload);
        },
        setIsRecommendedProductsLoadingState: (state: EmailRecommendationProductsState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isRecommendedProductsLoading: action.payload
            };
        },
        setIsRecommendedProductsErrorState: (state: EmailRecommendationProductsState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isRecommendedProductsError: action.payload
            };
        },
        setSearchProducts: (_state: EmailRecommendationProductsState, action: PayloadAction<SearchProducts>) => {
            setWindowItem('emailRecommendationsSearchProducts', action.payload);
        },
        setIsSearchProductsLoadingState: (state: EmailRecommendationProductsState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isSearchProductLoading: action.payload
            };
        },
        setFindProducts: (_state: EmailRecommendationProductsState, action: PayloadAction<SearchProducts>) => {
            setWindowItem('emailRecommendationsFindProducts', action.payload);
        },
        setIsFindProductsLoadingState: (state: EmailRecommendationProductsState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isFindProductsLoading: action.payload
            };
        },
        resetEmailRecommendationProductsState: () => {
            return initialState;
        },
        setSeedProductCategories: (state, action: PayloadAction<CategoryType[]>) => ({
            ...state,
            seedProductCategories: action.payload,
        }),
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
    resetEmailRecommendationProductsState,
    setSeedProductCategories
} = emailRecommendationProductsSlice.actions;

export default emailRecommendationProductsSlice;
