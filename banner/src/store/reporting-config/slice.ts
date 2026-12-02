import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type ReportingViewState = 'LIVEBOARD_LOADER_VIEW' | 'AUTH_EXPIRY_BANNER_VIEW' | 'CUSTOM_DATA_VIEW' | 'CUSTOM_DATA_LOADER_VIEW' | 'LIVEBOARD_VIEW';
export type ReportingViewAction = { type: 'SET_LIVEBOARD_LOADING' } | { type: 'SET_AUTH_EXPIRY_BANNER' } | { type: 'SET_CUSTOM_DATA' } | { type: 'SET_CUSTOM_DATA_LOADING' } | { type: 'SET_LIVEBOARD' };


type ReportingConfigState = {
    reportingViewState: ReportingViewState,
    tsActiveConnectionFailureCount: number, //It maintains count when handshaking fails with TS with token.
    authToken: string | null,
    legacyAuthToken: string | null,
    isLegacyReport: boolean,
    defaultCategory: string | null,
};

const initialState: ReportingConfigState = {
    reportingViewState: 'LIVEBOARD_LOADER_VIEW',
    tsActiveConnectionFailureCount: 0,
    authToken: null,
    legacyAuthToken: null,
    isLegacyReport: false,
    defaultCategory: null
};

const reportingConfigSlice = createSlice({
    name: 'reportingConfigState',
    initialState,
    reducers: {
        setAuthTokenState: (state, action: PayloadAction<{ token: string | null }>) => {
            return {
                ...state,
                authToken: action.payload.token,
                legacyAuthToken: null,
                tsActiveConnectionFailureCount: state.tsActiveConnectionFailureCount + 1
            };
        },
        setLegacyAuthTokenState: (state, action: PayloadAction<{ token: string | null }>) => {
            return {
                ...state,
                legacyAuthToken: action.payload.token,
                authToken: null,
                tsActiveConnectionFailureCount: state.tsActiveConnectionFailureCount + 1
            };
        },
        setReportingViewAction: (state, action: PayloadAction<ReportingViewAction>) => {
            switch (action.payload.type) {
                case 'SET_LIVEBOARD_LOADING':
                    return {
                        ...state,
                        reportingViewState: 'LIVEBOARD_LOADER_VIEW'
                    };
                case 'SET_AUTH_EXPIRY_BANNER':
                    return {
                        ...state,
                        reportingViewState: 'AUTH_EXPIRY_BANNER_VIEW'
                    };
                case 'SET_CUSTOM_DATA':
                    return {
                        ...state,
                        reportingViewState: 'CUSTOM_DATA_VIEW'
                    };
                case 'SET_CUSTOM_DATA_LOADING':
                    return {
                        ...state,
                        reportingViewState: 'CUSTOM_DATA_LOADER_VIEW'
                    };
                case 'SET_LIVEBOARD':
                    return {
                        ...state,
                        reportingViewState: 'LIVEBOARD_VIEW'
                    };
                default:
                    return state;
            }
        },
        setIsLegacyReportState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLegacyReport: action.payload
            };
        },
        setDefaultCategory: (state, action: PayloadAction<string | null>) => {
            return {
                ...state,
                defaultCategory: action.payload
            };
        }

    }
});

export const { setAuthTokenState, setLegacyAuthTokenState, setReportingViewAction, setIsLegacyReportState, setDefaultCategory } = reportingConfigSlice.actions;
export default reportingConfigSlice;
