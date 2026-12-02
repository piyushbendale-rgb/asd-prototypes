import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type AdvancedSettingsState = {
    advancedSettingsActiveTabIndex: number;
}

const initialState: AdvancedSettingsState = {
    advancedSettingsActiveTabIndex: 0
};

const advancedSettingsSlice = createSlice({
    name: 'advancedSettingsState',
    initialState,
    reducers: {
        setAdvancedSettingsActiveTabIndexState: (state, action: PayloadAction<number>) => {
            return {
                ...state,
                advancedSettingsActiveTabIndex: action.payload
            };
        },
    }
});

export const {
    setAdvancedSettingsActiveTabIndexState
} = advancedSettingsSlice.actions;

export default advancedSettingsSlice;
