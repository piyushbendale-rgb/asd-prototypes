import { AppThunk } from '@/store';
import { setWindowItem } from '@/store/windowStore';
import { StartSiteCopyRequestSchema } from '@/dto/site-copy';
import { getForSiteId, getList } from '@/services/api/clusters';
import { handleErrorAction } from '@/store/responseHandling/action';
import { ValidateSourceSiteRequestSchema } from '@/dto/validate-source';
import { getForId as getSelectedWebsite } from '@/services/api/websites';
import { getList as getSearchConfigList } from '@/services/api/search-configurations';
import { ImportMerchOrPersonalizationDataRequestSchema } from '@/dto/import-merch-data';
import { getJobStatus, getSearchSpringWebsiteId, getSearchSpringWebsiteList, importMerchOrPersonalizationData, startSiteCopyOrMigrate, validateSourceSiteForCopy } from '@/services/api/copy-site';
import { TrackJobFormAction, CopyWebsiteFormAction, setTrackJobFormState, setCopyWebsiteFormState, setIsCopySiteValidationLoading, setIsCopySiteLoading, setIsCopySiteJobIdLoading, setMigrateWebsiteFormState, MigrateWebsiteFormAction, setMerchandisingImportFormState, setSupportedClusters, setClusterDesignations, setCopySiteSearchConfigurations, CopySiteConfigurationsState, setIsSiteConfigurationsLoading, setSelectedWebsite, setIsMerchandisingImportLoading, setIsCopySiteValidationFailed, setCopySiteJobId, setIsCreateNewWebsite, getSearchSpringSelectedWebsiteInfo, setIsSearchSpringWebsiteListLoading, setTrackJobData } from '@/store/copy-site/slice';

export const setTrackJobFormAction = (formAction: TrackJobFormAction) =>
    (dispatch: any) => {
        dispatch(setTrackJobFormState(formAction));
    };

export const setCopyWebsiteFormAction = (formAction: CopyWebsiteFormAction) =>
    (dispatch: any) => {
        dispatch(setCopyWebsiteFormState(formAction));
    };

export const setMigrateWebsiteFormAction = (formAction: MigrateWebsiteFormAction) =>
    (dispatch: any) => {
        dispatch(setMigrateWebsiteFormState(formAction));
    };
export const setMerchandisingImportFormAction = (formAction: MigrateWebsiteFormAction) =>
    (dispatch: any) => {
        dispatch(setMerchandisingImportFormState(formAction));
    };

export const toggleIsCopySiteValidationLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsCopySiteValidationLoading(isLoading));
    };

export const toggleIsCopySiteLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsCopySiteLoading(isLoading));
    };

export const toggleIsSiteConfigurationsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsSiteConfigurationsLoading(isLoading));
    };

export const toggleIsCopySiteJobIdLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsCopySiteJobIdLoading(isLoading));
    };

export const toggleIsMerchandisingImportLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsMerchandisingImportLoading(isLoading));
    };

export const toggleIsCopySiteValidationFailedAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsCopySiteValidationFailed(isLoading));
    };
export const toggleIsSearchSpringWebsiteListLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsSearchSpringWebsiteListLoading(isLoading));
    };

export const setIsCreateNewWebsiteAction = (isCreateNewWebsite: boolean) =>
    (dispatch: any) => {
        dispatch(setIsCreateNewWebsite(isCreateNewWebsite));
    };

export const validateSourceSiteForCopyAction = (data: ValidateSourceSiteRequestSchema): AppThunk =>
    async (dispatch) => {
        try {
            dispatch(toggleIsCopySiteValidationLoadingAction(true));
            const response = await validateSourceSiteForCopy(data);
            if (response.status === 200) {
                dispatch(toggleIsCopySiteValidationFailedAction(false));
            }
        } catch (err) {
            dispatch(toggleIsCopySiteValidationFailedAction(true));
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
            return;
        } finally {
            dispatch(toggleIsCopySiteValidationLoadingAction(false));
        }
    };

export const importMerchOrPersonalizationDataAction = (data: ImportMerchOrPersonalizationDataRequestSchema): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            dispatch(toggleIsMerchandisingImportLoadingAction(true));
            const response = await importMerchOrPersonalizationData({ siteId, ...data });
            if (response.status === 202) {
                dispatch(setCopySiteJobId(response.data.jobId));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        } finally {
            dispatch(toggleIsMerchandisingImportLoadingAction(false));
        }
    };

export const startSiteCopyOrMigrateAction = (data: StartSiteCopyRequestSchema): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            dispatch(toggleIsCopySiteLoadingAction(true));
            const response = await startSiteCopyOrMigrate({ siteId, ...data });
            if (response.status === 202) {
                dispatch(setCopySiteJobId(response.data.jobId));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        } finally {
            dispatch(toggleIsCopySiteLoadingAction(false));
        }
    };

export const getJobStatusAction = (jobId: string): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            dispatch(toggleIsCopySiteJobIdLoadingAction(true));
            const response = await getJobStatus(jobId, { siteId });
            if (response.status === 200) {
                dispatch(setTrackJobData(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        } finally {
            dispatch(toggleIsCopySiteJobIdLoadingAction(false));
        }
    };

export const getClustersAction = (): AppThunk =>
    async (dispatch) => {
        try {
            const response = await getList();
            if (response.status === 200) {
                const supportedClusters = response.data.clusters.filter(
                    (item) => item.status === 'active' && !item.dnsOnly && !item.ancillary
                );
                dispatch(setSupportedClusters(supportedClusters));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const getCopyOrMigrateWebsiteInfoAction =
    (siteId: string): AppThunk =>
        async (dispatch) => {
            try {
                dispatch(toggleIsSiteConfigurationsLoadingAction(true));
                const [
                    clustersResponse,
                    searchConfigResponse,
                    clusterDesignationResponse,
                    selectedWebsiteResponse,
                ] = await Promise.all([
                    getList(), // clusters
                    getSearchConfigList(siteId), // search configs
                    getForSiteId(siteId), // cluster designations
                    getSelectedWebsite(siteId)
                ]);

                // ---------- CLUSTERS ----------
                if (clustersResponse.status === 200) {
                    const supportedClusters = clustersResponse.data.clusters.filter(
                        (item) => item.status === 'active' && !item.dnsOnly && !item.ancillary
                    );
                    dispatch(setSupportedClusters(supportedClusters));
                }

                // ---------- SEARCH CONFIGURATIONS ----------
                if (searchConfigResponse.status === 200) {
                    const configs = searchConfigResponse.data.searchConfigurations.reduce(
                        (acc, item) => {
                            acc[item.name] = item;
                            return acc;
                        },
                        {} as CopySiteConfigurationsState['searchConfigurations']
                    );
                    dispatch(setCopySiteSearchConfigurations(configs));
                }

                // ---------- CLUSTER DESIGNATIONS ----------
                if (clusterDesignationResponse.status === 200) {
                    dispatch(setClusterDesignations(clusterDesignationResponse.data));
                }

                if (selectedWebsiteResponse.status === 200) {
                    dispatch(setSelectedWebsite(selectedWebsiteResponse.data));
                }

            } catch (err) {
                dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
            } finally {
                dispatch(toggleIsSiteConfigurationsLoadingAction(false));
            }
        };

export const getSearchSpringWebsiteListAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            dispatch(toggleIsSearchSpringWebsiteListLoadingAction(true));
            const response = await getSearchSpringWebsiteList({ siteId });
            if (response.status === 200) {
                setWindowItem('copySiteSSWebsiteList', response.data);
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        } finally {
            dispatch(toggleIsSearchSpringWebsiteListLoadingAction(false));
        }
    };

export const getSearchSpringWebsiteIdAction = (siteId: string): AppThunk =>
    async (dispatch) => {
        try {
            dispatch(toggleIsCopySiteJobIdLoadingAction(true));
            const response = await getSearchSpringWebsiteId(siteId, { siteId });
            if (response.status === 200) {
                dispatch(getSearchSpringSelectedWebsiteInfo(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        } finally {
            dispatch(toggleIsCopySiteJobIdLoadingAction(false));
        }
    };
