import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { StoreConfiguration } from '@/models/StoreConfiguration';

type StoreConfigurationsState = {
    storeConfigurations: StoreConfiguration[] | null;
    isLoading: boolean;
}

const initialState: StoreConfigurationsState = {
    storeConfigurations: null,
    isLoading: true,
};

const storeConfigurationsSlice = createSlice({
    name: 'storeConfigurationsState',
    initialState,
    reducers: {
        setStoreConfigurations: (state, action: PayloadAction<StoreConfiguration[]>) => {
            return {
                ...state,
                storeConfigurations: action.payload ?? []
            };
        },
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
    }
});

export const {
    setStoreConfigurations,
    setIsLoadingState,
} = storeConfigurationsSlice.actions;
export default storeConfigurationsSlice;
