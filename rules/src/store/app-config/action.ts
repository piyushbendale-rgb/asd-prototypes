import type { AppThunk } from '@/store';
import { syncPollingVisibility } from '@/utils/polling';
import { EnvConfig, setLaunchDarklyReadyState, setScreenDimensions, setEnvConfigState, setIsTabVisible } from '@/store/app-config/slice';

export const setScreenDimensionsAction = (screenDimensions: Array<number>) =>
    (dispatch: any) =>
        dispatch(setScreenDimensions(screenDimensions));

export const setLaunchDarklyReadyStateAction = (ldready: boolean) =>
    (dispatch: any) =>
        dispatch(setLaunchDarklyReadyState(ldready));

export const setEnvConfigStateAction = (envConfig: null | EnvConfig) =>
    (dispatch: any) =>
        dispatch(setEnvConfigState(envConfig));

export const setIsTabVisibleAction = (isVisible: boolean): AppThunk =>
    (dispatch) => {
        dispatch(setIsTabVisible(isVisible));
        syncPollingVisibility(isVisible);
    };

