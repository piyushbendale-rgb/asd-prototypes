import { AppThunk } from '@/store';
import { getFeedsAction } from '@/store/feeds/action';
import { handleErrorAction } from '@/store/responseHandling/action';
import { setXMLEtlCircularLoading, setFormState, FormAction } from '@/store/xml-etl/slice';
import { disableLiveIndexing, enableLiveIndexing } from '@/services/api/data-sync-etl-info';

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

            dispatch(setXMLEtlCircularLoading(true));
            await enableLiveIndexing(payload);
            dispatch(getFeedsAction());

        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(setXMLEtlCircularLoading(false));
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

            dispatch(setXMLEtlCircularLoading(true));
            await disableLiveIndexing(payload);
            dispatch(getFeedsAction());

        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(setXMLEtlCircularLoading(false));
        }
    };
};
