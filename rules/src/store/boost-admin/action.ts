import { AppThunk } from '@/store';
import { sortByKey } from '@/utils/array';
import { UserRole } from '@/enums/user-roles';
import { PollingKeys } from '@/enums/polling-keys';
import { startPolling, stopPolling } from '@/utils/polling';
import { getWindowItem, setWindowItem } from '@/store/windowStore';
import { handleErrorAction } from '@/store/responseHandling/action';
import { SalesExtractionStatus } from '@/enums/sales-extraction-status';
import { PersonalizationProductLookup } from '@/models/PersonalizationProductLookup';
import { ExclusionStatRows, ExclusionStats } from '@/models/PersonalizationSettingsStats';
import { syncSimilarProductRuleBucketsAction } from '@/store/personalization-settings-similar-product-rules/action';
import { syncCrossSellProductRuleBucketsAction } from '@/store/personalization-settings-cross-sell-product-rules/action';
import { setIsLoadingState, setIsSiblingProductsLoadingState, setStatusExclusionStats, setStatusOverallStats, setProductLookupResults, setSystemStatus, addToProductLookupResults, setPullSalesFromData } from '@/store/boost-admin/slice';
import { cancelStatusUpdate, getExclusionStats, getOverallStats, getPersonalizationCategories, getPersonalizationSettingsBrands, getPersonalizationSettingsProductDetails, getSalesExtractionPollStatus, getSiteStatus, restartStatusUpdate, startSalesExtraction, startStatusUpdate, publishGlobalExclusionUpdated } from '@/services/api/boost-admin';

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const getSystemStatusAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            boostAdminState: { generatorStatusValues, status }
        } = getState();
        try {
            const response = await getSiteStatus(siteId);
            if (response.status === 200) {
                if (status?.systemStatus
                    && status.systemStatus.status !== generatorStatusValues.COMPLETED
                    && response.data.overallStatus === generatorStatusValues.COMPLETED
                ) {
                    dispatch(getExclusionStatsAction());
                    dispatch(getOverallStatsAction());
                }
                dispatch(setSystemStatus({
                    lastUpdatedAt: response.data.lastGeneratorCompletion,
                    status: response.data.overallStatus,
                    statusMessage: response.data.message
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const getPullSalesStatusAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
        } = getState();
        try {
            const response = await getSalesExtractionPollStatus(siteId);
            if (response.status === 200) {
                dispatch(setPullSalesFromData(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const pollSystemStatusAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { translationState: { translations } } = getState();
        startPolling({
            key: PollingKeys.RULES_SETTINGS_SYSTEM_STATUS,
            strategy: 'exponential',
            interval: 30000,
            startImmediately: false,
            onStop: (reason) => {
                if (reason === 'maxRetries') {
                    dispatch(handleErrorAction({
                        error: new Error(translations.personalizationSettings!.failedToFetchSystemStatusMessage),
                        showSnackbar: true
                    }));
                }
            },
            pollingFn: async (pollCtrl) => {
                const { boostAdminState: { generatorStatusValues, status: { systemStatus } } } = getState();
                await dispatch(getSystemStatusAction());
                const isPaused = [
                    undefined,
                    generatorStatusValues.FAILED_ORCHESTRATION,
                    generatorStatusValues.FAILED,
                    generatorStatusValues.FAILED_GENERATOR,
                    generatorStatusValues.COMPLETED,
                    generatorStatusValues.CANCELLED_BY_USER,
                    generatorStatusValues.UPDATES_PAUSED,
                ].includes(systemStatus?.status);
                if (!isPaused) {
                    pollCtrl.setNextDelay(5000);
                }
            },
        });
    };

export const pollPullSalesFromPlatformAction = (startImmediately: boolean = false): AppThunk =>
    async (dispatch, getState) => {
        const { translationState: { translations } } = getState();
        startPolling({
            key: PollingKeys.PULL_SALES_FROM_DATA,
            strategy: 'exponential',
            interval: 30000,
            startImmediately: startImmediately,
            onStop: (reason) => {
                if (reason === 'maxRetries') {
                    dispatch(handleErrorAction({
                        error: new Error(translations.personalizationSettings!.failedToFetchSalesDataMessage),
                        showSnackbar: true
                    }));
                }
            },
            pollingFn: async (pollCtrl) => {
                const {
                    boostAdminState: { pullSalesFromData }
                } = getState();

                const isPaused = [
                    undefined,
                    SalesExtractionStatus.FINISHED,
                    SalesExtractionStatus.FAILED
                ].includes(pullSalesFromData.status);

                await dispatch(getPullSalesStatusAction());
                if (!isPaused) {
                    pollCtrl.setNextDelay(5000);
                }
            },
        });
    };

export const stopSystemStatusPolling = () => {
    stopPolling(PollingKeys.RULES_SETTINGS_SYSTEM_STATUS);
};

export const stopPullSalesPolling = () => {
    stopPolling(PollingKeys.PULL_SALES_FROM_DATA);
};

export const startStatusUpdateAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } }
        } = getState();
        try {
            const response = await startStatusUpdate(siteId);
            if (response.status === 200) {
                dispatch(getSystemStatusAction());
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const startPullSalesFromPlatformAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } }
        } = getState();
        try {
            const response = await startSalesExtraction(siteId);
            if (response.status === 200) {
                await dispatch(getPullSalesStatusAction());
                dispatch(pollPullSalesFromPlatformAction(true));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const cancelStatusUpdateAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } }
        } = getState();
        try {
            const response = await cancelStatusUpdate(siteId);
            if (response.status === 200) {
                dispatch(getSystemStatusAction());
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const restartStatusUpdateAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } }
        } = getState();
        try {
            const response = await restartStatusUpdate(siteId);
            if (response.status === 200) {
                dispatch(getSystemStatusAction());
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const getExclusionStatsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } }
        } = getState();
        try {
            const response = await getExclusionStats(siteId);
            if (response.status === 200) {
                dispatch(setStatusExclusionStats(response.data));
                dispatch(syncExclusionStatRowsAction());
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const getOverallStatsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            usersState: { orgLevelRoles, }
        } = getState();
        try {
            const response = await getOverallStats(siteId);
            if (response.status === 200) {
                dispatch(setStatusOverallStats({
                    isAdmin: [UserRole.ROLE_SUPERUSER].some((role) => orgLevelRoles?.includes(role)),
                    stats: response.data
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true, skipErrorCodes: [404] }));
        }
    };

export const getPersonalizationCategoriesAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } }
        } = getState();
        try {
            const response = await getPersonalizationCategories(siteId);
            if (response.status === 200) {
                setWindowItem('personalizationCategories', response.data);
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const getPersonalizationSettingsProductDetailsAction = (ids?: string[]): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            personalizationSettingsSimilarProductRulesState: { similarProductRules },
            personalizationSettingsCrossSellProductRulesState: { crossSellProductRules }
        } = getState();
        const productLookupResults = getWindowItem('personalizationProductLookupResults') ?? {};
        try {
            const missingIds = new Set<string>();
            if (ids) {
                ids.forEach(id => {
                    if (!productLookupResults[id]) {
                        missingIds.add(id);
                    }
                });
            } else {
                [
                    similarProductRules?.rules,
                    crossSellProductRules?.rules
                ].forEach(rules => rules?.forEach(rule => {
                    if (!productLookupResults[rule.seed]) {
                        missingIds.add(rule.seed);
                    }
                    rule.boosted.forEach(id => {
                        if (!productLookupResults[id]) {
                            missingIds.add(id);
                        }
                    });
                    rule.blocked.forEach(id => {
                        if (!productLookupResults[id]) {
                            missingIds.add(id);
                        }
                    });
                }));
            }
            if (missingIds.size === 0) {
                return;
            }
            const response = await getPersonalizationSettingsProductDetails(siteId, [...missingIds]);
            if (response.status === 200) {
                dispatch(setProductLookupResults(response.data));
                // The resolved lookups could belong to either resource's rules, so refresh both buckets.
                dispatch(syncSimilarProductRuleBucketsAction());
                dispatch(syncCrossSellProductRuleBucketsAction());
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const getSiblingProductDetailsAction = (siblingIds?: string[]): AppThunk =>
    async (dispatch) => {
        if (!siblingIds?.length) return;
        try {
            dispatch(setIsSiblingProductsLoadingState(true));
            await dispatch(getPersonalizationSettingsProductDetailsAction(siblingIds));
        } finally {
            dispatch(setIsSiblingProductsLoadingState(false));
        }
    };

export const addToProductLookupResultsAction = (product: PersonalizationProductLookup): AppThunk =>
    (dispatch) => {
        dispatch(addToProductLookupResults(product));
        // The added lookup could belong to either resource's rules, so refresh both buckets.
        dispatch(syncSimilarProductRuleBucketsAction());
        dispatch(syncCrossSellProductRuleBucketsAction());
    };

export const getPersonalizationSettingsBrandsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } }
        } = getState();
        try {
            const response = await getPersonalizationSettingsBrands(siteId);
            if (response.status === 200) {
                setWindowItem('personalizationBrandLookupResults', sortByKey(response.data, 'name'));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const publishGlobalExclusionUpdatedAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            await publishGlobalExclusionUpdated(siteId);
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

const buildStatRows = (
    headRows: ExclusionStatRows['rows'],
    detailRows: ExclusionStats['globalExclusions'] | undefined
): ExclusionStatRows => ({
    rows: [...headRows, ...detailRows ?? []],
    pinned: headRows.map(row => row.name)
});

export const syncExclusionStatRowsAction = (): AppThunk =>
    (_dispatch, getState) => {
        const {
            boostAdminState: { status: { exclusionStats } },
            translationState: { translations }
        } = getState();

        const excludedPercent = exclusionStats && exclusionStats.totalExcluded > 0
            ? (exclusionStats.percentExcluded <= 1 ? '< 1' : exclusionStats.percentExcluded)
            : 0;
        const excludedHeadRows = [{
            name: translations.personalizationSettings!.totalExcludedProductsLabel,
            value: (exclusionStats?.totalExcluded ?? '') + ' (' + excludedPercent + '%)',
            headRow: true
        }];
        // TODO: show only if isAdmin
        if (exclusionStats?.acceptablePercentExcludedThreshold) {
            excludedHeadRows.push({
                name: translations.personalizationSettings!.acceptableThresholdLabel,
                value: exclusionStats.acceptablePercentExcludedThreshold + '%',
                headRow: true
            });
        }

        const inactivePercent = exclusionStats && exclusionStats.totalInactive > 0
            ? (exclusionStats.percentInactive <= 1 ? '< 1' : exclusionStats.percentInactive)
            : 0;
        const inactiveHeadRows = [{
            name: translations.personalizationSettings!.totalInactiveProductsLabel,
            value: (exclusionStats?.totalInactive ?? 0) + ' (' + inactivePercent + '%)',
            headRow: true
        }];

        setWindowItem('personalizationExcludedStatRows', buildStatRows(excludedHeadRows, exclusionStats?.globalExclusions));
        setWindowItem('personalizationInactiveStatRows', buildStatRows(inactiveHeadRows, exclusionStats?.inactiveProducts));
    };

