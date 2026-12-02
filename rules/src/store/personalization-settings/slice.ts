import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type PersonalizationRulesSettingsState = {
    isLoading: boolean;
    shouldCreate: boolean;
    activeTabIndex: number;
}

const initialState: PersonalizationRulesSettingsState = {
    isLoading: true,
    shouldCreate: false,
    activeTabIndex: 0,
};

const personalizationRulesSettingsSystemStatusSlice = createSlice({
    name: 'personalizationRulesSettingsState',
    initialState,
    reducers: {
        // TODO: Currently in shared state since it covers the whole page's initial load; once each
        // resource fetches on its own route/mount instead of once at startup, this can move out too.
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        // TODO: Currently in shared state once its decoupled we can move it to each state where it will be responsible
        setShouldCreate: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                shouldCreate: action.payload
            };
        },
        // TODO: Currently in shared state since it drives the page's top-level tab navigation;
        // once each resource's UI is fully decoupled from a single shared tab index, this can move out too.
        setActiveTabIndex: (state, action: PayloadAction<number>) => {
            return {
                ...state,
                activeTabIndex: action.payload
            };
        },
    },
});

export const {
    setIsLoadingState,
    setShouldCreate,
    setActiveTabIndex
} = personalizationRulesSettingsSystemStatusSlice.actions;

export default personalizationRulesSettingsSystemStatusSlice;
