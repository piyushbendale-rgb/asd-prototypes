import { AppThunk } from '@/store';
import { startPolling } from '@/utils/polling';
import { emitEvent } from '@/hooks/useEventBus';
import { PollingKeys } from '@/enums/polling-keys';
import { IndexHistory } from '@/models/IndexHistory';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { cancelIndexing, getDataSyncInfoEtl, getIndexLogHistoryEtl, startIndexing, validateIndexabilityStatus } from '@/services/api/data-sync-etl-info';
import { setDataSyncInfo, setForceReIndexDialogState, setContinueIndexingDialogState, setIndexHistory, setIsLoadingState, setTableState, setActiveIndexHistory, setIsLoadingIndexHistory, setDataSyncActiveTabIndexState, setCopiedCampaignTableState, setValidateIndexabilityStatus, setOpenValidateIndexabilityStatusDialog, } from '@/store/data-sync-etl-info/slice';

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const toggleIsLoadingIndexHistoryAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingIndexHistory(isLoading));
    };

export const seContinueIndexingDialogStateAction = (openDialog: boolean) =>
    (dispatch: any) => {
        dispatch(setContinueIndexingDialogState(openDialog));
    };

export const setForceReIndexDialogStateAction = (openDialog: boolean) =>
    (dispatch: any) => {
        dispatch(setForceReIndexDialogState(openDialog));
    };

export const setActiveIndexHistoryAction = (history: IndexHistory) =>
    (dispatch: any) => {
        dispatch(setActiveIndexHistory(history));
    };

export const setTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean, id: string }> | null): AppThunk =>
    async (dispatch: any) =>
        await dispatch(setTableState({ activeId, pagination, sorting }));

export const setCopiedCampaignTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean, id: string }> | null): AppThunk =>
    async (dispatch: any) =>
        await dispatch(setCopiedCampaignTableState({ activeId, pagination, sorting }));

export const getDataSyncInfoAction = (requestedFeedId?: number): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { id: websiteId, siteId } }, feedsState: { firstFeed: { id } } } = getState();
        try {
            const response = await getDataSyncInfoEtl({ feedId: requestedFeedId ?? id ?? 0, websiteId, siteId });

            if (response.status === 200) {
                dispatch(setDataSyncInfo(response.data.results));
            }

        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const setDataSyncActiveTabIndexAction = (
    activeIndex?: number
) =>
    (dispatch: any) => {
        const tabs = ['sync-history', 'copied-campaigns'];
        // Since copied campaigns is a LD based flag feature, for few sites it is disabled,
        // so by default setting active tab to 0
        const finalIndex = activeIndex ?? 0;
        dispatch(setDataSyncActiveTabIndexState(finalIndex));
        emitEvent('URL_QUERY_SET', { key: 'tab', value: tabs[finalIndex] });
    };

export const getIndexHistoryAction = (startDate?: string, endDate?: string): AppThunk<Promise<boolean>> =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId, id: websiteId } }, feedsState: { firstFeed: { id }, dataSyncFeed: { activeIndexVersion } } } = getState();

        try {
            const response = await getIndexLogHistoryEtl(
                {
                    siteId,
                    'feedId': id,
                    'websiteId': websiteId,
                    'startDate': startDate,
                    'endDate': endDate
                }
            );

            if (
                response.status === 200
                && response.data?.result !== null
                && response.data.result.length > 0
            ) {
                dispatch(setIndexHistory(response.data.result));

                const activeIndexHistory = response.data.result.find((history) => history.indexVersion === activeIndexVersion);
                if (activeIndexHistory) dispatch(setActiveIndexHistoryAction(activeIndexHistory));
            }

            return true;
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
            return false;
        } finally {
            dispatch(toggleIsLoadingIndexHistoryAction(false));
        }
    };

export const cancelIndexingAction = (isRegen: boolean): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, feedsState: { firstFeed: { id } }, translationState: { translations } } = getState();
        try {
            const cancelIndexingPayload = {
                siteId: siteId,
                feedId: id ?? 0
            };

            const response = await cancelIndexing(cancelIndexingPayload);

            if (response.status === 200) {
                dispatch(handleSuccessAction({
                    messages: [isRegen ?
                        translations.dataSync!.stopValidationRegenSuccessMessage
                        : translations.dataSync!.stopValidationSuccessMessage
                    ]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const startIndexingAction = (mode: string): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, feedsState: { firstFeed: { id } }, translationState: { translations } } = getState();
        try {
            const startIndexingPayload = {
                siteId: siteId,
                feedId: id ?? 0,
                mode
            };

            const response = await startIndexing(startIndexingPayload);

            if (response.status === 200) {
                dispatch(handleSuccessAction({
                    messages: [translations.dataSync!.startValidationSuccessMessage]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const toggleOpenValidateIndexabilityStatusDialogAction = (openValidateIndexabilityStatusDialog: boolean) =>
    (dispatch: any) => {
        dispatch(setOpenValidateIndexabilityStatusDialog(openValidateIndexabilityStatusDialog));
    };

export const validateIndexabilityStatusAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } },
            feedsState: { firstFeed } } = getState();
        try {
            const response = await validateIndexabilityStatus({ siteId, feedId: firstFeed.id ?? 0 });
            if (response.status === 200) {
                dispatch(setValidateIndexabilityStatus(response.data));
            }
        } catch (error) {
            dispatch(
                handleErrorAction({ error: error as Error, showSnackbar: true })
            );
        }
    };

export const pollValidateIndexabilityStatusAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { translationState: { translations } } = getState();
        startPolling({
            key: PollingKeys.VALIDATE_INDEXABILITY_STATUS,
            strategy: 'fixed',
            interval: 60000,
            startImmediately: true,
            onStop: (reason) => {
                if (reason === 'maxRetries') {
                    dispatch(
                        handleErrorAction({
                            error: new Error(
                                translations.dataSync!.validateIndexabilityStatusFetchFailed
                            ),
                            showSnackbar: true,
                        })
                    );
                }
            },

            pollingFn: async () => {
                await dispatch(validateIndexabilityStatusAction());
            },
        });
    };
