import { TransformerSizes } from '@/models/TransformerSizes';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import CursorPaginationState from '@/models/CursorPaginationState';

export type TransformerSizesState = {
    transformerSizes: TransformerSizes[];
    isTransformerSizesLoading: boolean;
    cursorPaginationState: CursorPaginationState;
}

const initialState: TransformerSizesState = {
    transformerSizes: [],
    isTransformerSizesLoading: true,
    cursorPaginationState: {
        pageSize: 100,
        nextPageToken: null
    }
};

const transformerSizesSlice = createSlice({
    name: 'transformerSizesState',
    initialState,
    reducers: {
        setTransformerSizes: (state, action: PayloadAction<TransformerSizes[]>) => {
            return {
                ...state,
                transformerSizes: action.payload
            };
        },
        setIsTransformerSizesLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isTransformerSizesLoading: action.payload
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
    setTransformerSizes,
    setIsTransformerSizesLoadingState,
    setCursorPaginationState
} = transformerSizesSlice.actions;
export default transformerSizesSlice;
