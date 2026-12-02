import { ExtractorSizes } from '@/models/ExtractorSizes';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import CursorPaginationState from '@/models/CursorPaginationState';

export type ExtractorSizesState = {
    extractorSizes: ExtractorSizes[];
    isExtractorSizesLoading: boolean;
    cursorPaginationState: CursorPaginationState;
}

const initialState: ExtractorSizesState = {
    extractorSizes: [],
    isExtractorSizesLoading: true,
    cursorPaginationState: {
        pageSize: 100,
        nextPageToken: null
    }
};

const extractorSizesSlice = createSlice({
    name: 'extractorSizesState',
    initialState,
    reducers: {
        setExtractorSizes: (state, action: PayloadAction<ExtractorSizes[]>) => {
            return {
                ...state,
                extractorSizes: action.payload
            };
        },
        setIsExtractorSizesLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isExtractorSizesLoading: action.payload
            };
        },
        setCursorPaginationState: (state, action: PayloadAction<{ nextPageToken: string | null }>) => {
            return {
                ...state,
                cursorPaginationState: {
                    ...state.cursorPaginationState,
                    nextPageToken: action.payload.nextPageToken
                }
            };
        },
    }
});

export const {
    setExtractorSizes,
    setIsExtractorSizesLoadingState,
    setCursorPaginationState
} = extractorSizesSlice.actions;
export default extractorSizesSlice;
