import dayjs from 'dayjs';
import { AppThunk } from '@/store';
import utc from 'dayjs/plugin/utc';
import { startPolling } from '@/utils/polling';
import { PollingKeys } from '@/enums/polling-keys';
import { DataSyncFeed } from '@/models/DataSyncFeed';
import { getList, update } from '@/services/api/feeds';
import { DataSyncInfoStatus } from '@/enums/data-sync-info-status';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { getDataSyncInfoAction, getIndexHistoryAction } from '@/store/data-sync-etl-info/action';
import { SetIfAtDataSyncPage, setFeeds, setFirstFeed, setDataSyncFeed } from '@/store/feeds/slice';

dayjs.extend(utc);

export const SetIfAtDataSyncPageAction = (IfAtDataSyncPage: boolean) =>
    (dispatch: any) => {
        dispatch(SetIfAtDataSyncPage(IfAtDataSyncPage));
    };

export const setDataSyncFeedAction = (
    {
        lastIndexed,
        indexStatus,
        nextIndexTime,
        validationStatus,
        indexHintMessage,
        indexErrorMessage,
        activeIndexVersion,
        executionMode,
        id
    }: DataSyncFeed
) =>
    (dispatch: any) => {
        dispatch(setDataSyncFeed(
            {
                lastIndexed,
                indexStatus,
                nextIndexTime,
                validationStatus,
                indexHintMessage,
                indexErrorMessage,
                activeIndexVersion,
                executionMode,
                id
            }
        ));
    };

export const updateDataSyncAction = (feedId: number, dataSyncFeed: DataSyncFeed, successMessage?: string, requestedSiteId?: string, showSnackbar?: boolean): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, feedsState: { feeds, firstFeed } } = getState();
        try {
            const updatedFeed = {
                ...firstFeed,
                ...dataSyncFeed
            };
            const response = await update(requestedSiteId ?? siteId, feedId, updatedFeed);
            if (response.status === 200) {
                dispatch(setFeeds(feeds.map(f => f.id === feedId ? { ...updatedFeed, ...response.data } : f)));
                dispatch(setFirstFeed({ ...updatedFeed, ...response.data }));

                successMessage && dispatch(handleSuccessAction({
                    messages: [successMessage]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: showSnackbar ?? true, throwError: true }));
        }
    };

export const getDataSyncStatusIntervalAction = (skipOnPageLoad: boolean = true): AppThunk => {
    return (dispatch, getState) => {
        const { translationState: { translations } } = getState();
        // Kept across polls so a failed Index Logs fetch is retried until it succeeds
        let isIndexHistoryRefreshPending = false;

        startPolling({
            key: PollingKeys.DATA_SYNC_STATUS,
            strategy: 'exponential',
            interval: 180000, // 3 Mins
            maxDelay: 1800000, // 30 Mins
            maxRetries: 3,
            startImmediately: skipOnPageLoad,
            // App-wide poller: keeps running in the hidden leader tab so the session stays alive.
            runInHiddenLeaderTab: true,
            onStop: (reason) => {
                if (reason === 'maxRetries') {
                    dispatch(handleErrorAction({
                        error: new Error(translations.dataSync!.multiRetryFailsSnackbarMessage),
                        showSnackbar: true,
                        snackbarAction: 'refresh'
                    }));
                }
            },
            pollingFn: async (pollCtrl) => {
                try {
                    const {
                        feedsState: {
                            IfAtDataSyncPage, dataSyncFeed: { id: feedId, activeIndexVersion: previousActiveIndexVersion },
                            cursorPaginationState: { pageSize, nextPageToken }
                        },
                        websitesState: { selectedWebsite: { siteId } },
                        dataSyncEtlInfoState: { dataSyncInfo: previousDataSyncInfo }
                    } = getState();

                    const response = await getList(siteId, { pageSize, pageToken: nextPageToken });
                    const currentFeed = response.data.feeds[0];

                    // We are updating only data sync feed and not the whole feed,
                    // because when user is on data sources page and if data sync is running,
                    // there will be glitches

                    dispatch(setDataSyncFeedAction({
                        lastIndexed: currentFeed.lastIndexed,
                        indexStatus: currentFeed.indexStatus,
                        nextIndexTime: currentFeed.nextIndexTime,
                        validationStatus: currentFeed.validationStatus,
                        indexHintMessage: currentFeed.indexHintMessage,
                        indexErrorMessage: currentFeed.indexErrorMessage,
                        activeIndexVersion: currentFeed.activeIndexVersion,
                        executionMode: currentFeed.executionMode,
                        id: currentFeed.id
                    }));

                    if (IfAtDataSyncPage) {
                        await dispatch(getDataSyncInfoAction(feedId));
                        const { dataSyncEtlInfoState: { dataSyncInfo: currentDataSyncInfo } } = getState();

                        // Index Logs only change when an ETL step enters ACTIVE / DONE / ERROR (or a new run starts),
                        // or the active index changes - so fetch them only then, to reduce API calls
                        const hasEtlStepProgressed = (['extract', 'transform', 'load'] as const).some((step) => {
                            const previousStep = previousDataSyncInfo?.[step];
                            const currentStep = currentDataSyncInfo?.[step];

                            if (!currentStep) return false;

                            return [
                                DataSyncInfoStatus.ACTIVE,
                                DataSyncInfoStatus.DONE,
                                DataSyncInfoStatus.ERROR,
                            ].includes(currentStep.status)
                                && (
                                    currentStep.status !== previousStep?.status
                                    || currentStep.startDate !== previousStep?.startDate
                                );
                        });

                        if (hasEtlStepProgressed || currentFeed.activeIndexVersion !== previousActiveIndexVersion) {
                            isIndexHistoryRefreshPending = true;
                        }

                        if (isIndexHistoryRefreshPending) {
                            const now = dayjs.utc();
                            const endDate = now.format('YYYY-MM-DD');
                            const startDate = now.subtract(30, 'day').format('YYYY-MM-DD');
                            const isIndexHistoryFetched = await dispatch(getIndexHistoryAction(startDate, endDate));
                            isIndexHistoryRefreshPending = !isIndexHistoryFetched;
                        }
                    }

                    if (currentFeed.indexStatus === 'cancelled') {
                        pollCtrl.setNextDelay(10000);
                    } else if (IfAtDataSyncPage) {
                        // Polls every 1 minutes, or every 10 seconds when the sync page is active
                        pollCtrl.setNextDelay(['done', 'error', 'regen_error', 'paused'].includes(currentFeed.indexStatus ?? '')
                            ? 60000
                            : 10000
                        );
                    } else if (!['done', 'error', 'regen_error', 'paused'].includes(currentFeed.indexStatus ?? '')) {
                        // active but not on sync page — poll faster
                        pollCtrl.setNextDelay(80000);
                    }

                    // not on sync page → no setNextDelay, exponential backoff runs
                } catch (error) {
                    dispatch(handleErrorAction({ error: error as Error, throwError: true }));
                    throw error;
                }
            },
        });
    };
};
