// PROTOTYPE: new thunks for the asset library, modelled on store/banners/action.ts.
import { AppThunk } from '@/store';
import { Asset, SaveAsset } from '@/models/Asset';
import { create, getList, remove, update } from '@/services/api/assets';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { setAssets, setIsLoadingState, setTableState } from '@/store/assets/slice';

export const setTableStateAction = (
    activeId: number | string | null,
    pagination?: { pageIndex: number; pageSize: number } | null,
    sorting?: Array<{ desc: boolean, id: string }> | null): AppThunk =>
    async (dispatch: any) =>
        await dispatch(setTableState({
            activeId,
            ...(pagination ? { pagination } : {}),
            ...(sorting ? { sorting } : {})
        }));

export const getAssetsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getList(siteId);
            if (response.status === 200) {
                dispatch(setAssets(response.data.assets));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(setIsLoadingState(false));
        }
    };

// Reload with the skeleton showing (page load, prototype controls and site switches).
export const reloadAssetsAction = (): AppThunk =>
    async (dispatch) => {
        dispatch(setIsLoadingState(true));
        await dispatch(getAssetsAction());
    };

// Resolves with the new asset, so the banner editor can use it straight away. Throws on failure (the dialog stays
// open and shows the error).
export const createAssetAction = (asset: SaveAsset): AppThunk<Promise<Asset | null>> =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        try {
            const response = await create(siteId, asset);
            if (response.status === 200) {
                dispatch(setTableStateAction(response.data.id));
                await dispatch(getAssetsAction());
                dispatch(handleSuccessAction({ messages: [translations.assets!.createSnackbarSuccessLabel] }));
                return response.data;
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
        return null;
    };

export const updateAssetAction = (assetId: number, asset: SaveAsset): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        try {
            const response = await update(siteId, assetId, asset);
            if (response.status === 200) {
                dispatch(setTableStateAction(assetId));
                await dispatch(getAssetsAction());
                dispatch(handleSuccessAction({ messages: [translations.assets!.editSnackbarSuccessLabel] }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const removeAssetAction = (assetId: number): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        try {
            const response = await remove(siteId, assetId);
            if (response.status === 200) {
                await dispatch(getAssetsAction());
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translations.assets!.deleteSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
