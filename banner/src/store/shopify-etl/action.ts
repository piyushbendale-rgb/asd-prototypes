import { AppThunk } from '@/store';
import { Feed } from '@/models/Feeds';
import { ShopifyEtlBlog } from '@/models/ShopifyEtlBlog';
import { unserializePHPObj } from '@/utils/php-serialize';
import { ShopifyEtlLocale } from '@/models/ShopifyEtlLocale';
import { ShopifyEtlAppInfo } from '@/models/ShopifyEtlAppInfo';
import { ShopifyEtlLocation } from '@/models/ShopifyEtlLocation';
import { ShopifyEtlShopInfo } from '@/models/ShopifyEtlShopInfo';
import { ShopifyFormatConfig } from '@/models/ShopifyFormatConfig';
import { getShopifyAccessToken } from '@/services/api/auth-external';
import { ShopifyEtlPublication } from '@/models/ShopifyEtlPublication';
import { getFeedsAction, updateFeedAction } from '@/store/feeds/action';
import { StoreConfigurationName } from '@/enums/store-configuration-name';
import { getSearchConfigurationsAction } from '@/store/search-configurations/action';
import { MetaFieldDefinitionOwnerType } from '@/enums/metafield-definition-owner-type';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { createOrUpdateMultipleStoreConfigurationsAction } from '@/store/store-configuration/action';
import { enableLiveIndexing, disableLiveIndexing, enableDeltaIndexing, disableDeltaIndexing } from '@/services/api/data-sync-etl-info';
import { createShopifyEtlWebPixel, deleteShopifyEtlWebPixel, getShopifyEtlAuthorizationUrl, getShopifyEtlConfigurations, getShopifyEtlScopes, getShopifyAPIVersions, createShopifyStoreFront, deleteShopifyStoreFront, getMetaFieldDefinitions } from '@/services/api/shopify-etl';
import { setIsLoadingState, setShopifyEtlPublications, setShopifyEtlLocations, setShopifyEtlLocales, setShopifyEtlBlogs, setShopifyEtlAppInfo, setShopifyEtlAccesScope, setShopifyEtlShopInfo, ShopifyActionTypes, setIsShopifyUninstalledState, setFormState, FormAction, setShopifyAPIVersions, setShopifyEtlCircularLoading, setShopifyEtlDeltaCircularLoading, setMetaFieldOptionsState, setVariantMetaFieldOptionsState } from '@/store/shopify-etl/slice';

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };

export const verifyIsShopifyConnectedAction = (siteId: string, feed: Feed): AppThunk<Promise<'active' | 'inactive'>> => {
    return async (_dispatch) => {
        try {
            const response = await getShopifyAPIVersions({ siteId });
            const parsedConfig: ShopifyFormatConfig = feed.formatConfig && unserializePHPObj(feed.formatConfig ?? '');

            const payload = {
                siteId: siteId,
                websiteId: feed.websiteId,
                feedId: feed.id,
                apiVersion: parsedConfig.apiVersion || response.data.defaultApiVersion,
                userName: feed.username,
                token: feed.password
            };

            await getShopifyEtlConfigurations('shop-info', payload);
            return 'active';
        } catch (err) {
            return 'inactive';
        }
    };
};

export const getShopifyAccessTokenAction = (code: string, shop: string): AppThunk<Promise<string>> =>
    async (dispatch) => {
        try {
            const { data: { token } } = await getShopifyAccessToken({
                code,
                shop: shop.replace('.myshopify.com', '')
            });

            return token.toString();
        } catch (err) {
            return dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const getShopifyEtlConfigurationAction = (): AppThunk => {
    return async (dispatch, getState) => {
        try {
            await dispatch(getShopifyAPIVersionsAction());

            const {
                websitesState: { selectedWebsite },
                feedsState: { firstFeed },
                shopifyEtlState: { defaultShopifyAPIVersion }
            } = getState();

            const parsedConfig: ShopifyFormatConfig = firstFeed.formatConfig && unserializePHPObj(firstFeed.formatConfig ?? '');

            const payload = {
                siteId: selectedWebsite.siteId,
                websiteId: selectedWebsite.id,
                feedId: firstFeed.id,
                apiVersion: parsedConfig.apiVersion || defaultShopifyAPIVersion,
                userName: firstFeed.username,
                token: firstFeed.password,
                pageSize: 250,
                query: 'active:true',
            };

            const response = await Promise.all([
                getShopifyEtlConfigurations('publications', payload),
                getShopifyEtlConfigurations('locations', payload),
                getShopifyEtlConfigurations('locals', payload),
                getShopifyEtlConfigurations('blogs', payload),
                getShopifyEtlConfigurations('app-info', payload),
                getShopifyEtlConfigurations('shop-info', payload),
            ]);

            if (response[0].status === 200)
                dispatch(setShopifyEtlPublications(response[0].data?.publications as ShopifyEtlPublication[] ?? []));
            if (response[1].status === 200)
                dispatch(setShopifyEtlLocations(response[1].data?.locations as ShopifyEtlLocation[] ?? []));
            if (response[2].status === 200)
                dispatch(setShopifyEtlLocales(response[2].data?.locals as ShopifyEtlLocale[] ?? []));
            if (response[3].status === 200)
                dispatch(setShopifyEtlBlogs(response[3].data?.blogs as ShopifyEtlBlog[] ?? []));
            if (response[4].status === 200)
                dispatch(setShopifyEtlAppInfo(response[4].data?.appInfo as ShopifyEtlAppInfo ?? null));
            if (response[5].status === 200)
                dispatch(setShopifyEtlShopInfo(response[5].data?.shopinfo as ShopifyEtlShopInfo ?? null));

        } catch (err) {
            dispatch(setIsShopifyUninstalledState());
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };
};

export const getShopifyEtlScopesAction = (supportUpcomingScopes: boolean): AppThunk => {
    return async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            feedsState: { firstFeed: { shopifyElevatedToken } }
        } = getState();
        try {
            const response = await getShopifyEtlScopes({
                siteId: siteId,
                requireElevatedPrivileges: Boolean(shopifyElevatedToken && shopifyElevatedToken?.length > 0),
                includeUpcomingScopes: supportUpcomingScopes
            });

            if (response.status === 200)
                dispatch(setShopifyEtlAccesScope(response.data?.resolved_scopes as string[] ?? []));

        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
};

export const getShopifyAPIVersionsAction = (): AppThunk => {
    return async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getShopifyAPIVersions({ siteId });

            if (response.status === 200)
                dispatch(setShopifyAPIVersions(response.data));

        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
};

export const getShopifyEtlAuthorizationUrlAction = (
    action: ShopifyActionTypes,
    shopDomain: string,
    enableShopifyElevation: boolean
): AppThunk =>
    async (dispatch, getState) => {
        try {
            await dispatch(getShopifyAPIVersionsAction());

            const {
                authState: { isSignInPreviouslyAttempted },
                shopifyEtlState: { defaultShopifyAPIVersion },
                websitesState: { selectedWebsite: { siteId } }
            } = getState();


            const protocol = window.location.host.includes('localhost') ? 'http' : 'https';

            const { data: { resolved_scopes } } = await getShopifyEtlScopes({
                siteId: siteId,
                requireElevatedPrivileges: enableShopifyElevation,
                includeUpcomingScopes: true
            });

            const redirectURL = !isSignInPreviouslyAttempted && action === 'app-installation'
                ? 'https://athoscommerce.com/request-demo'
                : `${protocol}://${window.location.host}/data-connectors/data-sources/shopify/${action}`;

            const payload = {
                siteId: siteId,
                apiVersion: defaultShopifyAPIVersion,
                shopDomain: shopDomain,
                scopes: resolved_scopes.join(','),
                redirectURL: redirectURL
            };
            const { data: { authorization_url } } = await getShopifyEtlAuthorizationUrl(payload);
            return authorization_url ?? '';
        } catch (err) {
            return dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const createShopifyEtlWebPixelAction = (code: string, shop: string): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { shopifyEtlState } = getState();

            // TODO: Get this endpoint cached using browser cache API
            if (shopifyEtlState.defaultShopifyAPIVersion === '') {
                await dispatch(getShopifyAPIVersionsAction());
            }

            const {
                translationState: { translations },
                websitesState: { selectedWebsite },
                feedsState: { firstFeed },
                shopifyEtlState: { defaultShopifyAPIVersion }
            } = getState();

            const parsedConfig: ShopifyFormatConfig = firstFeed.formatConfig && unserializePHPObj(firstFeed.formatConfig ?? '');

            const { data: { token } } = await getShopifyAccessToken({
                code,
                shop: shop.replace('.myshopify.com', '')
            });

            //TODO: Remove unused params from below
            const payload = {
                siteId: selectedWebsite.siteId,
                websiteId: selectedWebsite.id,
                feedId: firstFeed.id,
                apiVersion: parsedConfig.apiVersion || defaultShopifyAPIVersion,
                userName: shop,
                token: token,
            };

            const response = await createShopifyEtlWebPixel(payload);

            if (response.status === 200) {
                await Promise.all([
                    dispatch(createOrUpdateMultipleStoreConfigurationsAction([
                        {
                            keyName: StoreConfigurationName.SHOPIFY_WEBPIXEL_ID,
                            keyValue: response.data.id
                        }
                    ])),
                    dispatch(updateFeedAction(firstFeed.id ?? 0, { ...firstFeed, password: token }))
                ]);

                dispatch(handleSuccessAction({
                    messages: [translations.shopify!.webPixelTrackingEnableTrackingSuccessMessage]
                }));
            }

        } catch (err) {
            return dispatch(handleErrorAction({ error: err as Error, showSnackbar: true, throwError: true }));
        }
    };

export const deleteShopifyEtlWebPixelAction = (): AppThunk =>
    async (dispatch, getState) => {
        try {
            const {
                translationState: { translations },
                websitesState: { selectedWebsite },
                feedsState: { firstFeed },
                storeConfigurationsState: { storeConfigurations },
                shopifyEtlState: { defaultShopifyAPIVersion }
            } = getState();

            const parsedConfig: ShopifyFormatConfig = firstFeed.formatConfig && unserializePHPObj(firstFeed.formatConfig ?? '');

            //TODO: Remove unused params from below
            const payload = {
                siteId: selectedWebsite.siteId,
                websiteId: selectedWebsite.id,
                feedId: firstFeed.id,
                apiVersion: parsedConfig.apiVersion || defaultShopifyAPIVersion,
                userName: firstFeed.username,
                token: firstFeed.password,
                webPixelId: storeConfigurations?.find(({ keyName, deletedAt }) =>
                    keyName === StoreConfigurationName.SHOPIFY_WEBPIXEL_ID && !deletedAt)?.keyValue ?? ''
            };

            const response = await deleteShopifyEtlWebPixel(payload);

            if (response.status === 200) {
                await dispatch(createOrUpdateMultipleStoreConfigurationsAction([
                    {
                        keyName: StoreConfigurationName.SHOPIFY_WEBPIXEL_ID,
                        keyValue: null
                    }
                ]));
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translations.shopify!.webPixelTrackingDisableTrackingSuccessMessage]
                }));
            }

        } catch (err: any) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const createShopifyStoreFrontAction = (): AppThunk =>
    async (dispatch, getState) => {
        try {
            const {
                translationState: { translations },
                websitesState: { selectedWebsite },
                feedsState: { firstFeed },
                shopifyEtlState: { defaultShopifyAPIVersion }
            } = getState();

            const parsedConfig: ShopifyFormatConfig = firstFeed.formatConfig && unserializePHPObj(firstFeed.formatConfig ?? '');

            const payload = {
                siteId: selectedWebsite.siteId,
                websiteId: selectedWebsite.id,
                feedId: firstFeed.id,
                apiVersion: parsedConfig.apiVersion || defaultShopifyAPIVersion,
                userName: firstFeed.username,
                token: firstFeed.password,
            };

            const response = await createShopifyStoreFront(payload);

            if (response.status === 200) {
                await Promise.all([
                    dispatch(createOrUpdateMultipleStoreConfigurationsAction([
                        {
                            keyName: StoreConfigurationName.SHOPIFY_STORE_FRONT_TOKEN,
                            keyValue: response.data.settings.accessToken
                        },
                        {
                            keyName: StoreConfigurationName.SHOPIFY_STORE_FRONT_TOKEN_ID,
                            keyValue: response.data.id
                        }
                    ])),
                    dispatch(updateFeedAction(firstFeed.id ?? 0, { ...firstFeed, password: firstFeed.password }))
                ]);

                dispatch(handleSuccessAction({
                    messages: [translations.shopify!.storeFrontAccessGrantSuccessMessage]
                }));
            }
        } catch (err) {
            return dispatch(handleErrorAction({ error: err as Error, showSnackbar: true, throwError: true }));
        }
    };

export const deleteShopifyStoreFrontAction = (): AppThunk =>
    async (dispatch, getState) => {
        try {
            const {
                translationState: { translations },
                websitesState: { selectedWebsite },
                feedsState: { firstFeed },
                storeConfigurationsState: { storeConfigurations },
                shopifyEtlState: { defaultShopifyAPIVersion }
            } = getState();

            const parsedConfig: ShopifyFormatConfig = firstFeed.formatConfig && unserializePHPObj(firstFeed.formatConfig ?? '');

            const payload = {
                siteId: selectedWebsite.siteId,
                websiteId: selectedWebsite.id,
                feedId: firstFeed.id,
                apiVersion: parsedConfig.apiVersion || defaultShopifyAPIVersion,
                userName: firstFeed.username,
                token: firstFeed.password,
                storeTokenId: storeConfigurations?.find(({ keyName, deletedAt }) =>
                    keyName === StoreConfigurationName.SHOPIFY_STORE_FRONT_TOKEN_ID && !deletedAt)?.keyValue ?? ''
            };

            const response = await deleteShopifyStoreFront(payload);

            if (response.status === 200) {
                await dispatch(createOrUpdateMultipleStoreConfigurationsAction([
                    {
                        keyName: StoreConfigurationName.SHOPIFY_STORE_FRONT_TOKEN,
                        keyValue: null
                    },
                    {
                        keyName: StoreConfigurationName.SHOPIFY_STORE_FRONT_TOKEN_ID,
                        keyValue: null
                    }
                ]));
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translations.shopify!.storeFrontAccessRevokeSuccessMessage]
                }));
            }
        } catch (err: any) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const grantShopifyEtlPersonalizationAccessAction = (code: string, shop: string): AppThunk =>
    async (dispatch, getState) => {
        const { translationState: { translations }, feedsState: { firstFeed } } = getState();
        try {
            const { data: { token } } = await getShopifyAccessToken({
                code,
                shop: shop.replace('.myshopify.com', '')
            });

            await dispatch(updateFeedAction(firstFeed.id ?? 0, {
                ...firstFeed,
                shopifyElevatedToken: token
            }));

            dispatch(handleSuccessAction({
                messages: [translations.shopify!.personalizationDataAccessGrantSuccessMessage]
            }));

        } catch (err) {
            return dispatch(handleErrorAction({ error: err as Error, showSnackbar: true, throwError: true }));
        }
    };

export const revokeShopifyEtlPersonalizationAccessAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { translationState: { translations }, feedsState: { firstFeed } } = getState();
        try {
            await dispatch(updateFeedAction(firstFeed.id ?? 0, {
                ...firstFeed,
                shopifyElevatedToken: null
            }));

            dispatch(handleSuccessAction({
                severity: 'info',
                messages: [translations.shopify!.personalizationDataAccessRevokeSuccessMessage]
            }));

        } catch (err) {
            return dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const verifyShopifyEtlAccessScopeAction = (code: string, shop: string): AppThunk =>
    async (dispatch, getState) => {
        const { translationState: { translations }, feedsState: { firstFeed } } = getState();
        try {
            const { data: { token } } = await getShopifyAccessToken({
                code,
                shop: shop.replace('.myshopify.com', '')
            });

            await dispatch(updateFeedAction(firstFeed.id ?? 0, { ...firstFeed, password: token }));

            dispatch(handleSuccessAction({
                severity: 'info',
                messages: [translations.shopify!.personalizationDataAccessGrantSuccessMessage]
            }));

        } catch (err) {
            return dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const enableLiveIndexingAction = (): AppThunk => {
    return async (dispatch, getState) => {
        try {
            const {
                websitesState: { selectedWebsite },
                feedsState: { firstFeed },
                shopifyEtlState: { defaultShopifyAPIVersion }
            } = getState();

            const parsedConfig: ShopifyFormatConfig = firstFeed.formatConfig && unserializePHPObj(firstFeed.formatConfig ?? '');

            const payload = {
                'siteId': selectedWebsite.siteId,
                'websiteId': firstFeed.websiteId,
                'feedId': firstFeed.id,
                'apiVersion': parsedConfig.apiVersion || defaultShopifyAPIVersion,
                'username': firstFeed.username,
                'token': firstFeed.password
            };

            const updatedFeed = {
                ...firstFeed,
                formatConfig: JSON.stringify({
                    ...parsedConfig,
                    localeId: null,
                    locationIds: [],
                    useTranslation: false,
                    useLocationContext: false,
                    trackLocationInventory: false,
                    supportCombinedListings: false,
                })
            };

            dispatch(setShopifyEtlCircularLoading(true));
            await dispatch(updateFeedAction(firstFeed.id ?? 0, updatedFeed));
            await enableLiveIndexing(payload);
            dispatch(getFeedsAction());

        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(setShopifyEtlCircularLoading(false));
        }
    };
};

export const disableLiveIndexingAction = (): AppThunk => {
    return async (dispatch, getState) => {
        try {
            const {
                websitesState: { selectedWebsite },
                feedsState: { firstFeed },
                shopifyEtlState: { defaultShopifyAPIVersion }
            } = getState();

            const parsedConfig: ShopifyFormatConfig = firstFeed.formatConfig && unserializePHPObj(firstFeed.formatConfig ?? '');

            const payload = {
                'siteId': selectedWebsite.siteId,
                'websiteId': firstFeed.websiteId,
                'feedId': firstFeed.id,
                'apiVersion': parsedConfig.apiVersion || defaultShopifyAPIVersion,
                'username': firstFeed.username,
                'token': firstFeed.password
            };

            dispatch(setShopifyEtlCircularLoading(true));
            await disableLiveIndexing(payload);
            dispatch(getFeedsAction());

        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(setShopifyEtlCircularLoading(false));
        }
    };
};

export const enableDeltaIndexingAction = (): AppThunk => {
    return async (dispatch, getState) => {
        try {
            const {
                websitesState: { selectedWebsite: { siteId } },
            } = getState();

            dispatch(setShopifyEtlDeltaCircularLoading(true));
            await enableDeltaIndexing({ siteId });
            await dispatch(getSearchConfigurationsAction());

        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(setShopifyEtlDeltaCircularLoading(false));
        }
    };
};

export const disableDeltaIndexingAction = (): AppThunk => {
    return async (dispatch, getState) => {
        try {
            const {
                websitesState: { selectedWebsite: { siteId } },
            } = getState();

            dispatch(setShopifyEtlDeltaCircularLoading(true));
            await disableDeltaIndexing({ siteId });
            await dispatch(getSearchConfigurationsAction());

        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(setShopifyEtlDeltaCircularLoading(false));
        }
    };
};

export const getMetaFieldDefinitionsAction = (ownerType: string): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, feedsState: { firstFeed: { id } } } = getState();
        try {
            const ownerTypes = ownerType === MetaFieldDefinitionOwnerType.PRODUCT ? [ownerType, MetaFieldDefinitionOwnerType.PRODUCT_VARIANT] : [ownerType];
            const response = await Promise.all(ownerTypes.map((type) =>
                getMetaFieldDefinitions({
                    siteId,
                    feedId: id ?? 0,
                    ownerType: type,
                })
            ));
            response.forEach((response, index) => {
                if (response.status === 200) {
                    const metaFieldOptions = Object.entries(response.data.metafieldDefinitions).map(([id, label]) => ({ id, label }));
                    dispatch(
                        ownerTypes[index] === MetaFieldDefinitionOwnerType.PRODUCT_VARIANT
                            ? setVariantMetaFieldOptionsState(metaFieldOptions)
                            : setMetaFieldOptionsState(metaFieldOptions)
                    );
                }
            });
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
