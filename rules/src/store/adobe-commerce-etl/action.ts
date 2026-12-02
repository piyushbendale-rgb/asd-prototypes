import { AppThunk } from '@/store';
import { Feed } from '@/models/Feeds';
import { unserializePHPObj } from '@/utils/php-serialize';
import { handleErrorAction } from '@/store/responseHandling/action';
import { VersionStatus } from '@/enums/adobe-commerce-version-status';
import { AdobeCommerceEtlStore } from '@/models/AdobeCommerceEtlStore';
import { getFeedsAction, updateFeedAction } from '@/store/feeds/action';
import { AdobeCommerceEtlVersion } from '@/models/AdobeCommerceEtlVersion';
import { AdobeCommerceFormatConfig } from '@/models/AdobeCommerceFormatConfig';
import { getAdobeCommerceEtlConfigurations } from '@/services/api/adobe-commerce-etl';
import { enableLiveIndexing, disableLiveIndexing } from '@/services/api/data-sync-etl-info';
import { setIsLoadingState, setFormState, FormAction, setAdobeCommerceEtlStores, setAdobeCommerceEtlCircularLoading } from '@/store/adobe-commerce-etl/slice';

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };

export const toggleAdobeCommerceEtlCircularLoading = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setAdobeCommerceEtlCircularLoading(isLoading));
    };

export const getAdobeCommerceConfigurationAction = (): AppThunk => {
    return async (dispatch, getState) => {
        try {
            const { websitesState: { selectedWebsite }, feedsState: { firstFeed } } = getState();

            const parsedConfig: AdobeCommerceFormatConfig = firstFeed.formatConfig && unserializePHPObj(firstFeed.formatConfig ?? '');

            const payload = {
                'siteId': selectedWebsite.siteId,
                'websiteId': firstFeed.websiteId,
                'feedId': firstFeed.id,
                'baseUrl': parsedConfig.baseUrl?.replace(/\/$/, ''),
                'consumerKey': parsedConfig.consumerKey,
                'consumerSecret': parsedConfig.consumerSecret,
                'token': parsedConfig.accessToken,
                'tokenSecret': parsedConfig.accessTokenSecret
            };

            const response = await Promise.all([
                getAdobeCommerceEtlConfigurations('shop-info', payload),
            ]);

            if (response[0].status === 200) {
                dispatch(setAdobeCommerceEtlStores((response[0].data as AdobeCommerceEtlStore[]) ?? []));
            }

        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };
};

export const checkAndUpdateVersionAction = (): AppThunk => {
    return async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite },
            feedsState: { firstFeed },
        } = getState();

        const parsedConfig: AdobeCommerceFormatConfig = firstFeed.formatConfig && unserializePHPObj(firstFeed.formatConfig ?? '');

        let updatedFeed: Feed = {
            ...firstFeed,
            formatConfig: JSON.stringify({
                ...parsedConfig,
                extensionMagentoVersion: null,
                extensionStatus: VersionStatus.NOT_CONNECTED,
                extensionVersion: null,
                extensionVersionCheckedAt: null,
                extensionLatestVersion: null,
                deploymentStatus: null
            })
        };

        try {
            const payload = {
                'siteId': selectedWebsite.siteId,
                'websiteId': firstFeed.websiteId,
                'feedId': firstFeed.id,
                'baseUrl': parsedConfig.baseUrl?.replace(/\/$/, ''),
                'consumerKey': parsedConfig.consumerKey,
                'consumerSecret': parsedConfig.consumerSecret,
                'token': parsedConfig.accessToken,
                'tokenSecret': parsedConfig.accessTokenSecret
            };

            dispatch(toggleAdobeCommerceEtlCircularLoading(true));
            const response = await getAdobeCommerceEtlConfigurations('version', payload);

            if (response.status === 200) {
                const data = response.data as AdobeCommerceEtlVersion;

                updatedFeed = {
                    ...firstFeed,
                    formatConfig: JSON.stringify({
                        ...parsedConfig,
                        extensionMagentoVersion: data.extensionVersion !== '' ? data.magentoVersion : null,
                        extensionStatus: data.extensionVersion !== '' ? VersionStatus.CONNECTED : VersionStatus.UNKNOWN,
                        extensionVersion: data.extensionVersion !== '' ? data.extensionVersion : null,
                        extensionVersionCheckedAt: data.extensionVersion !== '' ? Math.floor(Date.now() / 1000) : null,
                        extensionLatestVersion: data?.extensionLatestVersion !== '' ? data.extensionLatestVersion : null,
                        deploymentStatus: data?.deploymentStatus !== '' ? data.deploymentStatus : null
                    })
                };
                await dispatch(updateFeedAction(firstFeed.id ?? 0, updatedFeed));
            }

        } catch (err) {
            await dispatch(updateFeedAction(firstFeed.id ?? 0, updatedFeed));
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(toggleAdobeCommerceEtlCircularLoading(false));
        }
    };
};

export const enableLiveIndexingAction = (): AppThunk => {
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

            dispatch(toggleAdobeCommerceEtlCircularLoading(true));
            await enableLiveIndexing(payload);
            dispatch(getFeedsAction());

        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(toggleAdobeCommerceEtlCircularLoading(false));
        }
    };
};

export const disableLiveIndexingAction = (): AppThunk => {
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

            dispatch(toggleAdobeCommerceEtlCircularLoading(true));
            await disableLiveIndexing(payload);
            dispatch(getFeedsAction());

        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(toggleAdobeCommerceEtlCircularLoading(false));
        }
    };
};

