import { AppThunk } from '@/store';
import { Campaign } from '@/models/Campaign';
import { getWindowItem } from '@/store/windowStore';
import { SaveCampaignType } from '@/store/campaign-editor/slice';
import { getExperimentsAction } from '@/store/experiments/action';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import { getAllSortingDetailsAction } from '@/store/field-sorts/action';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { batchDelete, create, getForId, getList, remove, update } from '@/services/api/campaigns';
import { getCampaignFoldersAction, setActiveTabAction, setCurrentCampaignFolderAction } from '@/store/campaign-folders/action';
import { MoveFormAction, setCampaigns, setCursorPaginationState, setIsLoadingState, setMoveFormState, setSelectedCampaigns, setSelectedFolderCampaigns, setTableState } from '@/store/campaigns/slice';

export const setSelectedCampaignsAction = (campaigns: Array<number>) =>
    (dispatch: any) => dispatch(setSelectedCampaigns(campaigns));

export const setSelectedFolderCampaignsAction = (campaigns: Array<number>) =>
    (dispatch: any) => dispatch(setSelectedFolderCampaigns(campaigns));

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const setMoveFormAction = (formAction: MoveFormAction) =>
    (dispatch: any) => dispatch(setMoveFormState(formAction));

export const setTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean, id: string }> | null): AppThunk =>
    async (dispatch: any) =>
        await dispatch(setTableState({ activeId, pagination, sorting }));

export const initializeCampaignDataAction = (): AppThunk =>
    async (dispatch) => {
        try {
            await Promise.all([
                dispatch(getExperimentsAction()),
                dispatch(getCampaignsAction(true)),
                dispatch(getAllSortingDetailsAction())
            ]);
            await dispatch(getCampaignFoldersAction());
        } catch (err) {
            //do nothing since all calls having their try catch and error handling
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const getCampaignsAction = (isInitialLoad: boolean = false): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const allCampaigns: Campaign[] = [];
            let pageToken: string | null = null;

            do {
                const { campaignsState: { cursorPaginationState: { pageSize, nextPageToken } } } = getState();
                const response = await getList(siteId, { enabled: true, pageSize, pageToken: nextPageToken });

                if (response.status === 200) {
                    allCampaigns.push(...response.data.merchandisingCampaigns);
                    pageToken = response.data.nextPageToken || null;
                    dispatch(setCursorPaginationState({ nextPageToken: pageToken }));
                }
            } while (pageToken);

            dispatch(setCampaigns(allCampaigns));
            if (allCampaigns.filter((campaign: Campaign) => campaign.enabled && campaign.triggerType === 'global').length === 0 && isInitialLoad) dispatch(setActiveTabAction(0));
        } catch (err) {
            dispatch(setCursorPaginationState({ nextPageToken: null }));
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const getCampaignByIdsAction = (campaignIds: number[]): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await Promise.all(campaignIds.map(campaignId => getForId(siteId, campaignId)));
            
            if (response.every(res => res.status === 200)) {
                const campaignsMap = getWindowItem('campaignsMap') ?? {};
                dispatch(setCampaigns([...Object.values(campaignsMap).map(c => {
                    const updatedCampaign = response.find(res => res.data.id === c.id);
                    return updatedCampaign ? { ...c, ...updatedCampaign.data } : c;
                })]));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const createCampaignAction = (campaign: SaveCampaignType): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await create(siteId, campaign);

            if (response.status === 200) {
                const campaignsMap = getWindowItem('campaignsMap') ?? {};
                dispatch(setCampaigns([...Object.values(campaignsMap), response.data]));
            }
            return response;
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
            return;
        }
    };

export const updateCampaignAction = (campaignId: number, campaign: SaveCampaignType): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await update(siteId, campaignId, campaign);

            if (response.status === 200) {
                const campaignsMap = getWindowItem('campaignsMap') ?? {};
                dispatch(setCampaigns([...Object.values(campaignsMap).map(c => c.id === campaignId ? { ...c, ...response.data } : c)]));
            }
            return response;
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
            return;
        }
    };

// First we delete campaign then dialog closes with snackbar then it redirects to the list
export const removeCampaignAction = (campaignId: number): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            campaignFoldersState: { currentCampaignFolder },
            translationState: { translations }
        } = getState();
        try {
            const campaignsMap = getWindowItem('campaignsMap') ?? {};
            const response = await remove(siteId, campaignId);
            if (response.status === 200) {
                dispatch(setCampaigns([...Object.values(campaignsMap).filter(c => c.id !== campaignId)]));
                await dispatch(getCampaignFoldersAction());
                // Recompute selected folder campaign list after deletion 
                if (currentCampaignFolder) dispatch(setCurrentCampaignFolderAction(currentCampaignFolder));
                dispatch(trackUserflowEventAction('merchandising_campaign_deleted'));
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translations.campaign!.deleteDialogSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(trackUserflowEventAction('merchandising_campaign_deleted_error'));
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const batchDeleteCampaignAction = (campaignIds: number[]): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            campaignFoldersState: { currentCampaignFolder },
            translationState: { translations }
        } = getState();
        try {
            const campaignsMap = getWindowItem('campaignsMap') ?? {};
            const response = await batchDelete(siteId, campaignIds);
            if (response.status === 200) {
                dispatch(setCampaigns([...Object.values(campaignsMap).filter(c => c.id && !campaignIds.includes(c.id))]));
                await dispatch(getCampaignFoldersAction());
                // Recompute selected folder campaign list after deletion 
                if (currentCampaignFolder) dispatch(setCurrentCampaignFolderAction(currentCampaignFolder));
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translations.campaign!.deleteDialogSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
