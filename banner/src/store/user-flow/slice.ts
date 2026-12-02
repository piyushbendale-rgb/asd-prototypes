import { createSlice } from '@reduxjs/toolkit';

type UserFlowState = {
    isUserflowInitialized: boolean | null;
}

const initialState: UserFlowState = {
    isUserflowInitialized: null,
};

const userFlowSlice = createSlice({
    name: 'userFlowState',
    initialState,
    reducers: {
        setUserflowInitialized(state, action) {
            return {
                ...state,
                isUserflowInitialized: action.payload,
            };
        }
    }
});

export const {
    setUserflowInitialized
} = userFlowSlice.actions;

export default userFlowSlice;
