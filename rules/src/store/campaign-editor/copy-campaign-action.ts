import { AppThunk } from '@/store';
import { setWindowItem } from '@/store/windowStore';
import { toggleIsLoadingAction } from '@/store/campaign-editor/action';
import { setCopyCampaignPreviewDetails } from '@/store/campaign-editor/slice';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { getCopyCampaignJobDetails, getPreviewCopyCampaignDetails, initiateCopyCampaignJob } from '@/services/api/campaigns';

export const getCopyCampaignJobDetailsAction = (): AppThunk => {
    return async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            dispatch(toggleIsLoadingAction(true));
            const response = await getCopyCampaignJobDetails(siteId, { siteId });
            setWindowItem('copyCampaignJobSummaryDetails', response.data.results);
        }
        catch (error) {
            dispatch(handleErrorAction({ error: error as Error, showSnackbar: true }));
        }
        finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };
};

export const getPreviewCopyCampaignDetailsAction = (copyPayload: { siteIds: string[], actions: string[], campaignId: number }): AppThunk => {
    return async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const payload = {
                siteId: siteId,
                sourceSiteID: siteId,
                campaignID: copyPayload.campaignId,
                siteIDs: copyPayload.siteIds,
                actions: copyPayload.actions
            };

            const response = await getPreviewCopyCampaignDetails(siteId, payload);
            dispatch(setCopyCampaignPreviewDetails(response.data.results));
        }
        catch (error) {
            dispatch(handleErrorAction({ error: error as Error, showSnackbar: true, throwError: true }));
        }
    };
};

export const initiateCopyCampaignJobAction = (copyPayload: {
    targetSiteCampaigns: Array<{
        siteId: string,
        campaignId: number | null,
        overwrite: boolean
    }>,
    actions: string[],
    campaignId: number
}): AppThunk => {
    return async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        try {
            const payload = {
                siteId: siteId,
                sourceSiteID: siteId,
                campaignID: copyPayload.campaignId,
                targetSiteCampaigns: copyPayload.targetSiteCampaigns.map(t => ({
                    siteID: t.siteId,
                    campaignID: t.campaignId,
                    overwrite: t.overwrite
                })),
                actions: copyPayload.actions
            };

            await initiateCopyCampaignJob(siteId, payload);
            dispatch(handleSuccessAction({
                messages: [translations.campaignEditor!.copyCampaignSuccessSnackbarMessage]
            }));
        }
        catch (error) {
            dispatch(handleErrorAction({ error: error as Error, showSnackbar: true, throwError: true }));
        }
    };
};
