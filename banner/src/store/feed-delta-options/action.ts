import { AppThunk } from '@/store';
import { FeedDeltaOptions } from '@/models/FeedDeltaOptions';
import { handleErrorAction } from '@/store/responseHandling/action';
import { setFeedDeltaOptions, setDeltaScheduleInfo } from '@/store/feed-delta-options/slice';
import { getDeltaScheduleInfo, getFeedDeltaOptions, updateFeedDeltaOptions } from '@/services/api/feed-delta-options';

export const getFeedDeltaOptionsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, feedsState: { firstFeed } } = getState();
        try {
            const response = await getFeedDeltaOptions({ siteId, feedId: firstFeed.id ?? 0 });
            if (response.status === 200) {
                dispatch(setFeedDeltaOptions(response.data));
            }
        } catch (err) {
            return dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const updateFeedDeltaOptionsAction = (feedDeltaOptions: FeedDeltaOptions): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, feedsState: { firstFeed } } = getState();
        try {
            const response = await updateFeedDeltaOptions({ siteId, feedId: firstFeed.id ?? 0, ...feedDeltaOptions });
            if (response.status === 200) {
                await dispatch(getFeedDeltaOptionsAction());
            }
        } catch (err) {
            return dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const getDeltaSyncScheduleInfoAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, feedsState: { firstFeed } } = getState();
        try {
            const response = await getDeltaScheduleInfo({ siteId, feedId: firstFeed.id ?? 0 });
            if (response.status === 200) {
                dispatch(setDeltaScheduleInfo(response.data.results || []));
            }
        } catch (err) {
            return dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
