import { AppThunk } from '@/store';
import { Feed } from '@/models/Feeds';
import { FeedFormatType } from '@/enums/feed-format-type';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { getAllSitesFeedsList, getScheduleInfo, getList, update } from '@/services/api/feeds';
import { setCursorPaginationState, setIfAtDataSourceOverrided, setDataSourcesConnected, setFeeds, setFirstFeed, setIsLoadingState, setIsSiteIndexedAlready, setOpenDataSourceDialog, setScheduleInfo } from '@/store/feeds/slice';

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const toggleOpenDataSourceDialogAction = (openDataSourceDialog: boolean) =>
    (dispatch: any) => {
        dispatch(setOpenDataSourceDialog(openDataSourceDialog));
    };

export const setIsSiteIndexedAlreadyAction = (isSiteIndexedAlready: boolean) =>
    (dispatch: any) => {
        dispatch(setIsSiteIndexedAlready(isSiteIndexedAlready));
    };

export const setIfAtDataSourceOverridedAction = (ifDataSourceOverrided: boolean) =>
    (dispatch: any) => {
        dispatch(setIfAtDataSourceOverrided(ifDataSourceOverrided));
    };

export const setDataSourcesConnectedAction = (dataSourcesConnected: FeedFormatType) =>
    (dispatch: any) => {
        dispatch(setDataSourcesConnected(dataSourcesConnected));
    };

export const getFeedsAction = (requestedSiteId?: string): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId, id } },
            feedsState: { cursorPaginationState: { pageSize, nextPageToken } }
        } = getState();
        try {
            const response = await getList(requestedSiteId ?? siteId, { pageSize, pageToken: nextPageToken });

            if (response.status === 200) {
                //TODO: Not to save redux when current feed is for different website. To think of better approach for this
                if (id === response.data.feeds[0].websiteId) {
                    dispatch(setFeeds(response.data.feeds));

                    if (response.data.feeds[0].id) {
                        dispatch(setFirstFeed(response.data.feeds[0]));
                        dispatch(setCursorPaginationState({ nextPageToken: response.data.nextPageToken || null }));
                    }
                }
                return response.data.feeds[0];
            }
        } catch (err) {
            return dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const getAllSitesFeedsListAction = (): AppThunk =>
    async (dispatch, getState) => {
        try {
            let pageToken: string | null = null;
            const allFeeds: Feed[] = [];
            do {
                const { feedsState: { cursorPaginationState: { pageSize, nextPageToken } } } = getState();
                const response = await getAllSitesFeedsList({ pageSize, pageToken: nextPageToken });

                if (response.status === 200) {
                    allFeeds.push(...response.data.feeds);
                    pageToken = response.data.nextPageToken || null;
                    dispatch(setCursorPaginationState({ nextPageToken: pageToken }));
                }
            } while (pageToken);

            return allFeeds;
        } catch (err) {
            dispatch(setCursorPaginationState({ nextPageToken: null }));
            return dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const updateFeedAction = (feedId: number, feed: Feed, successMessage?: string, requestedSiteId?: string, showSnackbar?: boolean): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, feedsState: { feeds, dataSyncFeed } } = getState();
        try {
            const updatedFeed = {
                ...feed,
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

export const getScheduleInfoAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, feedsState: { firstFeed } } = getState();
        try {
            const response = await getScheduleInfo({ siteId, feedId: firstFeed.id ?? 0 });
            if (response.status === 200) {
                dispatch(setScheduleInfo(response.data.results || []));
            }
        } catch (err) {
            return dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };
