import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type ProductListState = {
    isSearchingProductsError: boolean;
    isSearchingProductsLoading: boolean;
    totalProducts: string[];
    totalProductsCount: number | null;
    matchedProducts: Record<string, string[]> | null;
    matchingProductsCount: number | null;
    isSearchingMatchingProducts: boolean;
    isSearchingMatchingProductsError: boolean;
};

const initialState: ProductListState = {
    isSearchingProductsError: false,
    isSearchingProductsLoading: false,
    totalProducts: [],
    totalProductsCount: null,
    matchedProducts: null,
    matchingProductsCount: null,
    isSearchingMatchingProducts: false,
    isSearchingMatchingProductsError: false,
};

const productListSlice = createSlice({
    name: 'personalizationSettingsProductListState',
    initialState,
    reducers: {
        setIsSearchingMatchingProductsState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isSearchingMatchingProducts: action.payload
            };
        },
        setIsSearchingMatchingProductsErrorState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isSearchingMatchingProductsError: action.payload
            };
        },
        setTotalProducts: (state, action: PayloadAction<string[]>) => {
            return {
                ...state,
                totalProducts: action.payload
            };
        },
        setTotalProductsCount: (state, action: PayloadAction<number>) => {
            return {
                ...state,
                totalProductsCount: action.payload
            };
        },
        setMatchingProducts: (state, action: PayloadAction<{ key: string, value: string[] }>) => {
            const { key, value } = action.payload;

            return {
                ...state,
                matchedProducts: {
                    ...state.matchedProducts,
                    [key]: value
                }
            };
        },
        setMatchingProductsCount: (state, action: PayloadAction<number | null>) => {
            return {
                ...state,
                matchingProductsCount: action.payload
            };
        },
        setIsSearchingProductsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isSearchingProductsLoading: action.payload
            };
        },
        setIsSearchingProductsErrorState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isSearchingProductsError: action.payload
            };
        },
    },
});

export const {
    setIsSearchingMatchingProductsErrorState,
    setIsSearchingMatchingProductsState,
    setMatchingProducts,
    setMatchingProductsCount,
    setTotalProducts,
    setTotalProductsCount,
    setIsSearchingProductsErrorState,
    setIsSearchingProductsLoadingState,
} = productListSlice.actions;

export default productListSlice;
