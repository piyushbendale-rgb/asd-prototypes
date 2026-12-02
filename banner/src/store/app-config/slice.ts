import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type EnvConfig = {
    SITE_ROOT_ADMINS: string;
}

export const tableLayout = {
    TABLE_PADDING: 48,
    MIN_CELL_WIDTH: 100,
    EMPTY_CELL_WIDTH: 8,
    MAX_CELL_WIDTH: 5000,
    STATUS_CELL_WIDTH: 140,
    OPTION_CELL_WIDTH: 100,
    ROW_EXPAND_CELL_WIDTH: 80,
    MIN_CELL_WIDTH_CHECKBOX: 85,
};

export const appLayout = {
    MAIN_DRAWER_WIDTH: 266,
    CAMPAIGN_DRAWER_WIDTH: 260,
    STANDARD_XGA_WIDTH: 900,
    MAIN_NAVIGATION_MARGIN: 66,
    MAIN_NAVIGATION_COLLAPSED_WIDTH: 72,
    FIXED_TABLE_WIDTH_BELOW_MIN_SCREEN_SIZE: 900,
};

export type AppConfigState = {
    screenSize: {
        width: number;
        height: number;
    };
    featureLayoutScreenSize: {
        width: number;
        height: number;
    };
    isLaunchDarklyReady: null | boolean;
    envConfig: null | EnvConfig;
    isTabVisible: boolean;
}

const initialState: AppConfigState = {
    screenSize: {
        width: 2000,
        height: 1500,
    },
    featureLayoutScreenSize: {
        width: 1980,
        height: 1000,
    },
    isLaunchDarklyReady: null,
    envConfig: null,
    isTabVisible: true,
};

const appConfigSlice = createSlice({
    name: 'appConfigState',
    initialState,
    reducers: {
        setScreenDimensions: (state, action: PayloadAction<Array<number>>) => {
            return {
                ...state,
                screenSize: {
                    width: action.payload[0],
                    height: action.payload[1],
                },
                featureLayoutScreenSize: {
                    width: action.payload[2],
                    height: action.payload[3],
                },
            };
        },
        setLaunchDarklyReadyState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLaunchDarklyReady: action.payload,
            };
        },
        setEnvConfigState: (state, action: PayloadAction<null | EnvConfig>) => {
            return {
                ...state,
                envConfig: action.payload,
            };
        },
        setIsTabVisible: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isTabVisible: action.payload,
            };
        }
    }
});

export const {
    setScreenDimensions,
    setLaunchDarklyReadyState,
    setEnvConfigState,
    setIsTabVisible
} = appConfigSlice.actions;
export default appConfigSlice;
