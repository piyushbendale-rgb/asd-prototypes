// PROTOTYPE: new slice for the asset library, modelled on store/banners/slice.ts. Read by the Assets page and by
// the banner editor's Choose from Assets dialog.
import { Asset } from '@/models/Asset';
import TableState from '@/models/TableState';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type AssetsState = {
    assets: Array<Asset>;
    isLoading: boolean;
    tableState: TableState;
};

const initialState: AssetsState = {
    assets: [],
    isLoading: true,
    tableState: {
        pagination: {
            pageIndex: 0,
            pageSize: 10,
        },
        activeId: null,
        sorting: []
    },
};

const assetsSlice = createSlice({
    name: 'assetsState',
    initialState,
    reducers: {
        setAssets: (state: AssetsState, action: PayloadAction<Array<Asset>>) => ({
            ...state,
            assets: action.payload
        }),
        setIsLoadingState: (state: AssetsState, action: PayloadAction<boolean>) => ({
            ...state,
            isLoading: action.payload
        }),
        setTableState: (state: AssetsState, action: PayloadAction<Partial<TableState>>) => ({
            ...state,
            tableState: {
                ...state.tableState,
                ...action.payload
            }
        }),
    }
});

export const {
    setAssets,
    setIsLoadingState,
    setTableState,
} = assetsSlice.actions;

export default assetsSlice;
