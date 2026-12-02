import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type FeaturePermissions = {
    [key: string]: boolean;
};

export type FeaturePermissionsState = {
    featurePermissions: FeaturePermissions;
    isLoading: boolean;
}

const initialState: FeaturePermissionsState = {
    featurePermissions: {} as FeaturePermissions,
    isLoading: true
};

const featurePermissionsSlice = createSlice({
    name: 'featurePermissionsState',
    initialState,
    reducers: {
        setFeaturePermissions(state, action: PayloadAction<FeaturePermissions>) {
            return {
                ...state,
                featurePermissions: action.payload
            };
        },
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        }
    },
});

export const {
    setFeaturePermissions,
    setIsLoadingState,
} = featurePermissionsSlice.actions;

export default featurePermissionsSlice;
