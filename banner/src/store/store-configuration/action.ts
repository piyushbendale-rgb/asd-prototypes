import { AppThunk } from '@/store';
import { StoreConfiguration } from '@/models/StoreConfiguration';
import { handleErrorAction } from '@/store/responseHandling/action';
import { StoreConfigurationName } from '@/enums/store-configuration-name';
import { getList, create, update, remove } from '@/services/api/store-configuration';
import { setStoreConfigurations, setIsLoadingState } from '@/store/store-configuration/slice';

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const getStoreConfigurationsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getList(siteId);
            if (response.status === 200) {
                dispatch(setStoreConfigurations(response.data.storeConfigurations));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const createStoreConfigurationAction = (newStoreConfiguration: StoreConfiguration): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            storeConfigurationsState: { storeConfigurations }
        } = getState();

        try {
            const response = await create(siteId, newStoreConfiguration);
            if (response.status === 200) {
                dispatch(setStoreConfigurations([...(storeConfigurations || []), response.data]));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const updateStoreConfigurationAction = (keywordId: number, newStoreConfiguration: StoreConfiguration): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            storeConfigurationsState: { storeConfigurations }
        } = getState();

        try {
            const response = await update(siteId, keywordId, newStoreConfiguration);
            if (response.status === 200) {
                dispatch(setStoreConfigurations((storeConfigurations || []).map(sc => sc.id === keywordId ? response.data : sc)));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const removeStoreConfigurationAction = (keywordId: number): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, storeConfigurationsState: { storeConfigurations } } = getState();
        try {
            const response = await remove(siteId, keywordId);
            if (response.status === 200) {
                dispatch(setStoreConfigurations((storeConfigurations || []).filter(sc => sc.id !== keywordId)));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const createOrUpdateMultipleStoreConfigurationsAction = (configurations: Array<{ keyName: StoreConfigurationName; keyValue: string | null }>): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { feedsState: { firstFeed }, storeConfigurationsState: { storeConfigurations } } = getState();

            const configurationsPromise = configurations.map((config) => {
                const existing = storeConfigurations?.find((s) => s.keyName === config.keyName && !s.deletedAt);
                if (existing) {
                    return dispatch(updateStoreConfigurationAction(existing?.id ?? 0, {
                        ...existing,
                        keyValue: config.keyValue,
                    }));
                }
                else {
                    return dispatch(createStoreConfigurationAction({
                        feedId: firstFeed.id ?? 0,
                        storeDomain: firstFeed.username ?? '',
                        keyName: config.keyName,
                        keyValue: config.keyValue,
                    }));
                }
            });

            await Promise.all(configurationsPromise);

        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
