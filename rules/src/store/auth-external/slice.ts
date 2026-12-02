import { createSlice } from '@reduxjs/toolkit';

type AuthExternalState = {
    isLoadingThoughSpotToken: boolean;
    thoughtSpotToken: string | null;
    isLoadingPersonlizationBoostApiToken: boolean;
    personlizationBoostApiToken: string | null;
}

const initialState: AuthExternalState = {
    isLoadingThoughSpotToken: false,
    thoughtSpotToken: null,
    isLoadingPersonlizationBoostApiToken: false,
    personlizationBoostApiToken: null
};

const authExternalSlice = createSlice({
    name: 'authExternalState',
    initialState,
    reducers: {
        //TODO: create all reducers.

    }
});

export const {
} = authExternalSlice.actions;

export default authExternalSlice;
