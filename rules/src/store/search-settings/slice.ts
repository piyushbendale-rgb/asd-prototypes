import SearchSettings from '@/models/SearchSettings';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type SearchSettingsState = {
    searchSettings: SearchSettings;
    currentSearchSettings: SearchSettings | null,
    isLoading: boolean
}

const initialState: SearchSettingsState = {
    searchSettings: {} as SearchSettings,
    currentSearchSettings: null,
    isLoading: true
};

const searchSettingsSlice = createSlice({
    name: 'searchSettingsState',
    initialState,
    reducers: {
        setSearchSettings(state, action: PayloadAction<SearchSettings>) {
            return {
                ...state,
                searchSettings: action.payload
            };
        },
        setCurrentSearchSettings(state, action: PayloadAction<SearchSettings | null>) {
            return {
                ...state,
                currentSearchSettings: action.payload
            };
        },
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
    },
});

export const {
    setSearchSettings,
    setCurrentSearchSettings,
    setIsLoadingState
} = searchSettingsSlice.actions;

export default searchSettingsSlice;
