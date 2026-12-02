import { setWindowItem } from '@/store/windowStore';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product, SearchProducts } from '@/models/SearchProducts';

export type CampaignSearchProductsState = {
    searchProductIds: string[],
    unpinningRulesProducts: string[];
    findProductListLoading: boolean;
    searchProductListLoading: boolean;
    previewProductListLoading: boolean;
}

const initialState: CampaignSearchProductsState = {
    searchProductIds: [],
    unpinningRulesProducts: [],
    findProductListLoading: true,
    searchProductListLoading: true,
    previewProductListLoading: false,
};

const productListSlice = createSlice({
    name: 'campaignSearchProductsState',
    initialState,
    reducers: {
        setUnpinningRulesProducts: (state, action: PayloadAction<string[]>) => {
            return {
                ...state,
                unpinningRulesProducts: action.payload
            };
        },
        setSearchProductIds: (state, action: PayloadAction<SearchProducts['results']>) => {
            return {
                ...state,
                searchProductIds: action.payload.map(p => p.groupId),
            };
        },
        setSearchProductDetailsMap: (_state, action: PayloadAction<{ [productId: string]: Product }>) => {
            setWindowItem('campaign-searchProductDetailsMap', action.payload);
        },
        setSearchProductList: (_state, action: PayloadAction<SearchProducts>) => {
            setWindowItem('campaign-searchProductList', action.payload);
        },
        setPreviewProductList: (_state, action: PayloadAction<SearchProducts>) => {
            setWindowItem('campaign-previewProductList', action.payload);
        },
        setFindProductList: (_state, action: PayloadAction<SearchProducts>) => {
            setWindowItem('campaign-findProductList', action.payload);
        },
        setProductFacets: (_state, action: PayloadAction<SearchProducts['facets']>) => {
            setWindowItem('campaign-productFacets', action.payload);
        },
        setBulkImportProductList: (_state, action: PayloadAction<Product[]>) => {
            setWindowItem('campaign-bulkImportProductList', action.payload);
        },
        setExampleProductList: (_state, action: PayloadAction<SearchProducts>) => {
            setWindowItem('campaign-exampleProductList', action.payload);
        },
        setBoostMatchesMap: (_state, action: PayloadAction<Record<string, Set<string>>>) => {
            setWindowItem('campaign-boostMatchesMap', action.payload);
        },
        setFindProductListLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                findProductListLoading: action.payload
            };
        },
        setSearchProductListLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                searchProductListLoading: action.payload
            };
        },
        setPreviewProductListLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                previewProductListLoading: action.payload
            };
        },
        resetCampaignSearchProductsState: () => initialState
    }
});

export const {
    setUnpinningRulesProducts,
    setSearchProductIds,
    setSearchProductDetailsMap,
    setSearchProductList,
    setPreviewProductList,
    setFindProductList,
    setProductFacets,
    setBulkImportProductList,
    setExampleProductList,
    setFindProductListLoading,
    setSearchProductListLoading,
    setPreviewProductListLoading,
    resetCampaignSearchProductsState,
    setBoostMatchesMap
} = productListSlice.actions;
export default productListSlice;
