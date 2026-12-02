import { AppThunk } from '@/store';
import { UserRole } from '@/enums/user-roles';
import { FeaturePermission } from '@/models/FeaturePermission';
import FeaturePermissionName from '@/enums/feature-permission-name';
import { linkGlobalLocationToBadgeAction } from '@/store/badges/action';
import { getList, create, update } from '@/services/api/feature-permisssions';
import { toggleDefaultClusterDesignationsAction } from '@/store/clusters/action';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { setDefaultHybridSearchValuesAction } from '@/store/feature-permissions/post-enable-feature-action';
import { FeaturePermissions, setFeaturePermissions, setIsLoadingState } from '@/store/feature-permissions/slice';

// feature permissions are a bounded name -> enabled map, so a single page always covers the whole set.
// the constant exists because the v1 site-scoped list handler calls Pagination.SetRequired(), so leaving
// pageSize off the query is rejected with a 422 rather than defaulting to unpaginated
const FEATURE_PERMISSIONS_PAGE_SIZE = 1000;

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const getFeaturePermissionsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            usersState: { orgLevelRoles }
        } = getState();
        try {
            const response = await getList(siteId, { pageSize: FEATURE_PERMISSIONS_PAGE_SIZE });
            if (response.status === 200) {
                let features = response.data.featurePermissions;

                // If no features exist, create default
                if (features.length === 0) {
                    if ([UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER].some((role) => orgLevelRoles?.includes(role))) {
                        const defaultFeature = {
                            name: FeaturePermissionName.ACCOUNT_MANAGER_BADGE,
                            enabled: false
                        };
                        const createResponse = await create(siteId, defaultFeature);
                        if (createResponse.status === 200) {
                            features = [
                                {
                                    ...defaultFeature,
                                    ...(createResponse.data ?? {})
                                }
                            ];
                        }
                    }
                }

                const featuresObject = {} as FeaturePermissions;

                features.forEach((feature) => {
                    featuresObject[feature.name] = feature.enabled;
                });
                dispatch(setFeaturePermissions(featuresObject));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const createFeaturePermissionsAction = (data: FeaturePermission): AppThunk =>
    async (dispatch, getState) => {
        const {
            translationState: { translations },
            websitesState: { selectedWebsite: { siteId } },
            featurePermissionsState: { featurePermissions },
        } = getState();

        try {
            await data.enabled
                ? dispatch(preFeaturePermissionEnableAction(data.name))
                : dispatch(preFeaturePermissionDisableAction(data.name));

            const response = await create(siteId, data);

            await data.enabled
                ? dispatch(postFeaturePermissionEnableAction(data.name))
                : dispatch(postFeaturePermissionDisableAction(data.name));

            if (response.status === 200) {
                dispatch(setFeaturePermissions({ ...featurePermissions, [response.data.name]: response.data.enabled }));
                dispatch(handleSuccessAction({
                    messages: [translations.manageFeatures!.editSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const updateFeaturePermissionsAction = (name: FeaturePermissionName, data: { enabled: boolean }): AppThunk =>
    async (dispatch, getState) => {
        const { 
            translationState: { translations },
            websitesState: { selectedWebsite: { siteId } }, 
            featurePermissionsState: { featurePermissions },
        } = getState();
        
        try {
            await data.enabled
                ? dispatch(preFeaturePermissionEnableAction(name))
                : dispatch(preFeaturePermissionDisableAction(name));

            const response = await update(siteId, name, data);

            await data.enabled
                ? dispatch(postFeaturePermissionEnableAction(name))
                : dispatch(postFeaturePermissionDisableAction(name));

            if (response.status === 200) {
                dispatch(setFeaturePermissions({ ...featurePermissions, [response.data.name]: response.data.enabled }));
                dispatch(handleSuccessAction({
                    messages: [translations.manageFeatures!.editSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

const preFeaturePermissionEnableAction = (name: FeaturePermissionName): AppThunk =>
    async (dispatch) => {
        try {
            switch (name) {
                default:
                    break;
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

const preFeaturePermissionDisableAction = (name: FeaturePermissionName): AppThunk =>
    async (dispatch) => {
        try {
            switch (name) {
                default:
                    break;
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

const postFeaturePermissionEnableAction = (name: FeaturePermissionName): AppThunk =>
    async (dispatch) => {
        try {
            switch (name) {
                case FeaturePermissionName.CUSTOMER_CONFIGURED_BADGES:
                    await dispatch(linkGlobalLocationToBadgeAction());
                    break;
                case FeaturePermissionName.PERSONALIZATION_GENERATOR:
                    if (String(process.env.NEXT_PUBLIC_ENV) === 'production') {
                        await dispatch(toggleDefaultClusterDesignationsAction(false));
                    }
                    break;
                case FeaturePermissionName.HYBRID_SEARCH_ENABLED:
                    await dispatch(setDefaultHybridSearchValuesAction());
                    break;
                default:
                    break;
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

const postFeaturePermissionDisableAction = (name: FeaturePermissionName): AppThunk =>
    async (dispatch) => {
        try {
            switch (name) {
                case FeaturePermissionName.PERSONALIZATION_GENERATOR:
                    if (String(process.env.NEXT_PUBLIC_ENV) === 'production') {
                        await dispatch(toggleDefaultClusterDesignationsAction(true));
                    }
                    break;
                default:
                    break;
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
