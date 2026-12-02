import { AppThunk } from '@/store';
import { getFeedsAction } from '@/store/feeds/action';
import { handleErrorAction } from '@/store/responseHandling/action';
import { disableLiveIndexing, enableLiveIndexing } from '@/services/api/data-sync-etl-info';
import { setJSONEtlCircularLoading, setFormState, FormAction } from '@/store/json-etl/slice';

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };

export const enableExpressSyncAction = (): AppThunk => {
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

            dispatch(setJSONEtlCircularLoading(true));
            await enableLiveIndexing(payload);
            dispatch(getFeedsAction());

        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(setJSONEtlCircularLoading(false));
        }
    };
};

export const disableExpressSyncAction = (): AppThunk => {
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

            dispatch(setJSONEtlCircularLoading(true));
            await disableLiveIndexing(payload);
            dispatch(getFeedsAction());

        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(setJSONEtlCircularLoading(false));
        }
    };
};
