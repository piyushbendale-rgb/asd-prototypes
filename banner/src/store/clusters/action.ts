import { AppThunk } from '@/store';
import { ClusterDesignations } from '@/models/ClusterDesignations';
import { getList, getForSiteId, update } from '@/services/api/clusters';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { setClusterDesignations, setClusters, setIsClusterDesignationsLoading, setIsClustersLoading, setOpenDialog, } from '@/store/clusters/slice';

export const toggleIsClustersLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsClustersLoading(isLoading));
    };

export const toggleIsClusterDesignationsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsClusterDesignationsLoading(isLoading));
    };

export const toggleOpenDialogAction = (isOpen: boolean) =>
    (dispatch: any) => {
        dispatch(setOpenDialog(isOpen));
    };

export const getClustersAction = (): AppThunk =>
    async (dispatch) => {
        try {
            const response = await getList();
            if (response.status === 200) {
                //TODO: Later verify if production check is also required? make that configurable
                const supportedClusters = response.data.clusters.filter(
                    (item) => item.status === 'active' && !item.ancillary && !item.dnsOnly
                );
                dispatch(setClusters(supportedClusters));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsClustersLoadingAction(false));
        }
    };

export const getClusterDesignationsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getForSiteId(siteId);
            if (response.status === 200) {
                dispatch(setClusterDesignations(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsClusterDesignationsLoadingAction(false));
        }
    };

export const updateClusterDesignationsAction = (clusterDesignations: ClusterDesignations, showSuccessSnackbar: boolean = true): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        try {
            const response = await update(siteId, clusterDesignations);
            if (response.status === 200) {
                dispatch(setClusterDesignations(response.data));
                showSuccessSnackbar && dispatch(handleSuccessAction({
                    messages: [translations.clusters!.editFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const toggleDefaultClusterDesignationsAction = (setDefault: boolean): AppThunk =>
    async (dispatch, getState) => {
        try {
            await dispatch(getClusterDesignationsAction());
            // Cluster ID 1 represents the default cache cluster.
            // This is assigned when Personalization Generator is disabled.
            const defaultClusterId = 1;

            // This is the Personalized Cache cluster ID.
            // When Personalization Generator is enabled, this gets set by default.
            const personalizedCacheClusterId = 2;

            const { clustersState: { clusterDesignations: { clusterIds } } } = getState();
            dispatch(updateClusterDesignationsAction({
                clusterIds: [
                    ...clusterIds?.filter(c => setDefault ? c !== personalizedCacheClusterId : c !== defaultClusterId),
                    ...(setDefault ? [defaultClusterId] : [personalizedCacheClusterId])
                ]
            }, false));
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: false, showSnackbar: true }));
        }
    };
