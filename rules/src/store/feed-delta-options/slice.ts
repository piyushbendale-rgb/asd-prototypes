import { FeedDeltaOptions } from '@/models/FeedDeltaOptions';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type FeedDeltaOptionsState = {
    feedDeltaOptions: FeedDeltaOptions | null;
    deltaScheduleInfo: Array<{ value: number, schedule: string }>;
}

const initialState: FeedDeltaOptionsState = {
    feedDeltaOptions: null,
    deltaScheduleInfo: []
};

const feedDeltaOptionsSlice = createSlice({
    name: 'feedDeltaOptionsState',
    initialState,
    reducers: {
        setFeedDeltaOptions: (state, action: PayloadAction<FeedDeltaOptions>) => {
            return {
                ...state,
                feedDeltaOptions: action.payload
            };
        },
        setDeltaScheduleInfo: (state, action: PayloadAction<Array<{ value: number, schedule: string }>>) => {
            return {
                ...state,
                deltaScheduleInfo: action.payload?.sort((a, b) => a.value - b.value)
            };
        }
    }
});

export const {
    setFeedDeltaOptions,
    setDeltaScheduleInfo
} = feedDeltaOptionsSlice.actions;

export default feedDeltaOptionsSlice;
