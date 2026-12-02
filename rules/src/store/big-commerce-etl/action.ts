import { AppThunk } from '@/store';
import { getFeedsAction } from '@/store/feeds/action';
import { handleErrorAction } from '@/store/responseHandling/action';
import { getBigCommerceEtlConfigurations } from '@/services/api/big-commerce-etl';
import { getSearchConfigurationsAction } from '@/store/search-configurations/action';
import { disableDeltaIndexing, enableDeltaIndexing, disableLiveIndexing, enableLiveIndexing } from '@/services/api/data-sync-etl-info';
import { setIsLoadingState, setFormState, setBigCommerceEtlChannels, FormAction, setBigCommerceEtlCircularLoading, setBigCommerceEtlDeltaCircularLoading } from '@/store/big-commerce-etl/slice';

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };

export const getBigCommerceConfigurationAction = (): AppThunk => {
    return async (dispatch, getState) => {
        try {
            const { websitesState: { selectedWebsite }, feedsState: { firstFeed } } = getState();

            const [_, storeHash, apiVersion] = (firstFeed.url ?? '').match(/stores\/([^/]+)\/([^/]+)/) || [];
            const payload = {
                'siteId': selectedWebsite.siteId,
                'websiteId': firstFeed.websiteId,
                'feedId': firstFeed.id,
                'apiVersion': apiVersion,
                'clientId': firstFeed.username,
                'token': firstFeed.password,
                'userName': firstFeed.username,
                'storeHash': storeHash,
                'platforms': ['bigcommerce', 'catalyst'],
                'types': ['storefront'],
                'statuses': ['prelaunch', 'active', 'connected']
            };

            const response = await Promise.all([
                getBigCommerceEtlConfigurations('channels/list', payload),
            ]);

            if (response[0].status === 200) {
                dispatch(setBigCommerceEtlChannels(response[0].data?.channels ?? []));
            }

        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };
};

export const enableDeltaIndexingAction = (): AppThunk => {
    return async (dispatch, getState) => {
        try {
            const {
                websitesState: { selectedWebsite: { siteId } },
            } = getState();

            dispatch(setBigCommerceEtlDeltaCircularLoading(true));
            await enableDeltaIndexing({ siteId });
            await dispatch(getSearchConfigurationsAction());

        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(setBigCommerceEtlDeltaCircularLoading(false));
        }
    };
};

export const disableDeltaIndexingAction = (): AppThunk => {
    return async (dispatch, getState) => {
        try {
            const {
                websitesState: { selectedWebsite: { siteId } },
            } = getState();

            dispatch(setBigCommerceEtlDeltaCircularLoading(true));
            await disableDeltaIndexing({ siteId });
            await dispatch(getSearchConfigurationsAction());

        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(setBigCommerceEtlDeltaCircularLoading(false));
        }
    };
};

export const enableExpressSyncAction = (): AppThunk => {
    return async (dispatch, getState) => {
        try {
            const {
                websitesState: { selectedWebsite },
                feedsState: { firstFeed }
            } = getState();

            const payload = {
                'siteId': selectedWebsite.siteId,
                'websiteId': firstFeed.websiteId,
                'feedId': firstFeed.id,
            };

            dispatch(setBigCommerceEtlCircularLoading(true));
            await enableLiveIndexing(payload);
            dispatch(getFeedsAction());

        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(setBigCommerceEtlCircularLoading(false));
        }
    };
};

export const disableExpressSyncAction = (): AppThunk => {
    return async (dispatch, getState) => {
        try {
            const {
                websitesState: { selectedWebsite },
                feedsState: { firstFeed }
            } = getState();

            const payload = {
                'siteId': selectedWebsite.siteId,
                'websiteId': firstFeed.websiteId,
                'feedId': firstFeed.id,
            };

            dispatch(setBigCommerceEtlCircularLoading(true));
            await disableLiveIndexing(payload);
            dispatch(getFeedsAction());

        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(setBigCommerceEtlCircularLoading(false));
        }
    };
};

