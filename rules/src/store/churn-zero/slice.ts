import { createSlice } from '@reduxjs/toolkit';

type ChurnZeroState = {
    isChurnZeroInitialized: boolean | null;
}

const initialState: ChurnZeroState = {
    isChurnZeroInitialized: null,
};

const churnZeroSlice = createSlice({
    name: 'churnZeroState',
    initialState,
    reducers: {
        setChurnZeroInitialized(state, action) {
            return {
                ...state,
                isChurnZeroInitialized: action.payload,
            };
        }
    }
});

export const {
    setChurnZeroInitialized
} = churnZeroSlice.actions;

export default churnZeroSlice;
