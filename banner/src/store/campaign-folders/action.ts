import { AppThunk } from '@/store';
import { emitEvent } from '@/hooks/useEventBus';
import { CampaignFolder } from '@/models/CampaignFolder';
import { CampaignFolderType } from '@/enums/campaigns-folder-type';
import { setSelectedFolderCampaignsAction } from '@/store/campaigns/action';
import { getList, create, update, remove } from '@/services/api/campaigns-folders';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { setCampaignFolders, setCurrentCampaignFolder, setActiveTab, setFormState, FormAction, setIsLoadingState, setCursorPaginationState } from '@/store/campaign-folders/slice';

export const setActiveTabAction = (
    activeIndex?: number
) =>
    (dispatch: any, getState: any) => {
        const { campaignEditorState: { editorDialogState } } = getState();
        const tabs = ['default-campaigns', 'targeted-campaigns'];
        const tabFromUrl = new URLSearchParams(window.location.search).get('tab');
        const indexFromUrl = tabs.indexOf(tabFromUrl || '');
        const finalIndex = activeIndex ?? (indexFromUrl !== -1 ? indexFromUrl : 1);
        dispatch(setActiveTab(finalIndex));
        dispatch(setCurrentCampaignFolder(null));
        // Avoid updating tab if editor is open
        if (!editorDialogState.openDialog) emitEvent('URL_QUERY_SET', { key: 'tab', value: tabs[finalIndex] });
    };

export const setCurrentCampaignFolderAction = (folder: CampaignFolder) =>
    (dispatch: any, getState: any) => {
        const { campaignsState: { campaigns }, campaignFoldersState: { campaignFolders } } = getState();

        const campaignsByFolder = folder
            ? campaigns?.filter((campaignId: number) => campaignFolders?.get(folder.id ?? 0)?.campaignIds?.includes(campaignId ?? 0))
            : [];

        dispatch(setCurrentCampaignFolder(folder));
        dispatch(setSelectedFolderCampaignsAction(campaignsByFolder));
    };

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const getCampaignFoldersAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            translationState: { translations },
            websitesState: { selectedWebsite: { siteId } },
            campaignsState: { targetedCampaigns },
            campaignFoldersState: { cursorPaginationState: { pageSize, nextPageToken } }
        } = getState();
        try {
            const response = await getList(siteId, { pageSize, pageToken: nextPageToken });
            if (response.status === 200) {
                const allCampaignIdsInFolders = new Set(response.data.merchandisingFolders.flatMap(folder => folder.campaignIds));
                const uncategorizedFolder: CampaignFolder = {
                    id: -1,
                    name: translations.campaign!.uncategorized,
                    type: CampaignFolderType.UNCATEGORIZED_FOLDER,
                    campaignIds: targetedCampaigns?.map(campaignId => campaignId ?? 0).filter(id => !allCampaignIdsInFolders.has(id)) || []
                };

                const foldersMap: Map<number, CampaignFolder> = new Map([[uncategorizedFolder.id ?? 0, uncategorizedFolder]]);
                response.data.merchandisingFolders.reduce((map, folder) => {
                    //folder should have only enabled campaigns
                    const filteredCampaignIds = targetedCampaigns?.filter((campaignId: number) => folder.campaignIds?.includes(campaignId ?? 0));
                    map.set(folder.id ?? 0, { ...folder, campaignIds: filteredCampaignIds.map(f => f ?? 0) });
                    return map;
                }, foldersMap);

                dispatch(setCampaignFolders(foldersMap));
                dispatch(setCursorPaginationState({ nextPageToken: response.data.nextPageToken ?? null }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const createCampaignFolderAction = (newCampaignFolder: Omit<CampaignFolder, 'type'>): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            translationState: { translations },
            campaignFoldersState: { campaignFolders }
        } = getState();
        try {
            const response = await create(siteId, newCampaignFolder);
            if (response.status === 200) {
                const foldersMap: Map<number, CampaignFolder> = new Map(campaignFolders);
                foldersMap.set(response.data.id ?? 0, response.data);
                dispatch(setCampaignFolders(foldersMap));

                dispatch(handleSuccessAction({
                    messages: [translations.campaign!.createFolderFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const updateCampaignFolderAction = (folderId: number, data: Omit<CampaignFolder, 'type'>): AppThunk =>
    async (dispatch, getState) => {
        const {
            translationState: { translations },
            campaignFoldersState: { campaignFolders },
            websitesState: { selectedWebsite: { siteId } },
        } = getState();

        try {
            const response = await update(siteId, folderId, data);

            if (response.status === 200) {
                const foldersMap: Map<number, CampaignFolder> = new Map(campaignFolders);
                const targetFolder = { ...campaignFolders?.get(folderId), ...response.data };
                foldersMap.set(folderId, targetFolder);
                dispatch(setCampaignFolders(foldersMap));

                if (targetFolder) {
                    dispatch(setCurrentCampaignFolderAction({ ...targetFolder, ...response.data }));
                }
                dispatch(handleSuccessAction({
                    messages: [translations.campaign!.editFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const moveCampaignFolderAction = (folderId: number, data: Omit<CampaignFolder, 'type'>, movingToUncategorized: boolean = false): AppThunk =>
    async (dispatch, getState) => {
        const {
            translationState: { translations },
            campaignsState: { selectedCampaigns },
            websitesState: { selectedWebsite: { siteId } },
            campaignFoldersState: { currentCampaignFolder, campaignFolders },
        } = getState();

        try {
            const response = await update(siteId, folderId, data);
            if (response.status === 200) {
                const uncategorizedFolder = campaignFolders?.get(-1);
                const foldersMap: Map<number, CampaignFolder> = new Map(campaignFolders);
                const targetFolder = { ...campaignFolders?.get(folderId), ...response.data };
                foldersMap.set(targetFolder?.id ?? 0, targetFolder);

                if (movingToUncategorized && uncategorizedFolder) {
                    foldersMap.set(uncategorizedFolder.id ?? 0, {
                        ...uncategorizedFolder,
                        campaignIds: [...uncategorizedFolder.campaignIds, ...selectedCampaigns],
                    });
                }
                else if (currentCampaignFolder) {
                    foldersMap.set(currentCampaignFolder.id ?? 0, {
                        ...(currentCampaignFolder || {}),
                        campaignIds: currentCampaignFolder.campaignIds.filter(id => !targetFolder?.campaignIds.includes(id)) || [],
                    });
                }

                dispatch(setCampaignFolders(foldersMap));
                dispatch(setCurrentCampaignFolderAction((movingToUncategorized ? foldersMap.get(-1) : targetFolder) || targetFolder));

                dispatch(handleSuccessAction({
                    messages: [translations.campaign!.moveFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const removeCampaignFolderAction = (folderId: number): AppThunk =>
    async (dispatch, getState) => {
        const {
            translationState: { translations },
            campaignFoldersState: { campaignFolders },
            websitesState: { selectedWebsite: { siteId } },
        } = getState();
        try {
            const response = await remove(siteId, folderId);
            if (response.status === 200) {
                const uncategorizedFolder = campaignFolders?.get(-1);
                const foldersMap: Map<number, CampaignFolder> = new Map(campaignFolders);
                foldersMap.delete(folderId);
                
                if (uncategorizedFolder) {
                    foldersMap.set(uncategorizedFolder.id ?? 0, {
                        ...uncategorizedFolder,
                        campaignIds: [...uncategorizedFolder.campaignIds, ...campaignFolders?.get(folderId)?.campaignIds ?? []],
                    });
                }

                dispatch(setCampaignFolders(foldersMap));
                dispatch(setActiveTabAction(1));
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translations.campaign!.deleteDialogSnackbarFolderSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const bulkMoveCampaignsFoldersAction = (targetFolderId: number): AppThunk =>
    async (dispatch, getState) => {
        const {
            campaignsState: { campaigns },
            translationState: { translations },
            campaignFoldersState: { campaignFolders },
            websitesState: { selectedWebsite: { siteId } },
            campaignsState: { targetedCampaigns, selectedCampaigns },
        } = getState();

        try {
            const targetFolder = campaignFolders?.get(targetFolderId);
            const selectedCampaignsSet = new Set(selectedCampaigns);

            const updatedFolders = Array.from(campaignFolders?.values() ?? [])
                .filter(
                    folder =>
                        folder.id !== targetFolderId &&
                        folder.campaignIds.some(id => selectedCampaignsSet.has(id))
                )
                .map(folder => ({
                    ...folder,
                    campaignIds: folder.campaignIds.filter(id => !selectedCampaignsSet.has(id)),
                }));

            const foldersMap = new Map(campaignFolders);
            updatedFolders.forEach(folder => foldersMap.set(folder.id ?? 0, folder));

            if (targetFolderId !== -1) {
                const response = await update(siteId, targetFolderId, {
                    name: targetFolder?.name ?? '',
                    campaignIds: [...targetFolder?.campaignIds ?? [], ...selectedCampaigns],
                });
                foldersMap.set(targetFolderId, { ...targetFolder, ...response.data });
            }
            else {
                await Promise.all(
                    updatedFolders.map(folder =>
                        update(siteId, folder.id ?? 0, {
                            name: folder.name,
                            campaignIds: folder.campaignIds,
                        })
                    )
                );
            }

            //Updating Uncategorized Folder
            const uncategorizedFolder = foldersMap.get(-1);
            if (uncategorizedFolder) {
                const allCampaignIdsInFolders = new Set(
                    Array.from(foldersMap.values())
                        .filter(folder => folder.id !== -1)
                        .flatMap(folder => folder.campaignIds)
                );

                const updatedUncategorizedFolder = {
                    ...uncategorizedFolder,
                    campaignIds: targetedCampaigns?.map(campaignId => campaignId ?? 0).filter(id => !allCampaignIdsInFolders.has(id)) || [],
                };
                foldersMap.set(-1, updatedUncategorizedFolder);
            }

            const updatedTargetFolder = foldersMap?.get(targetFolderId) ?? null;
            const campaignsByFolder = campaigns?.filter((campaignId: number) => updatedTargetFolder?.campaignIds?.includes(campaignId ?? 0)) || [];
            dispatch(setCurrentCampaignFolder(updatedTargetFolder));
            dispatch(setSelectedFolderCampaignsAction(campaignsByFolder));
            dispatch(setCampaignFolders(foldersMap));
            dispatch(handleSuccessAction({ messages: [translations.campaign!.moveFormSnackbarSuccessLabel] }));
        } catch (err) {
            dispatch(getCampaignFoldersAction());
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };
