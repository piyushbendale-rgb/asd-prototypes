import { AppThunk } from '@/store';
import SearchSettings from '@/models/SearchSettings';
import { getList, update } from '@/services/api/search-settings';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { setCurrentSearchSettings, setSearchSettings, setIsLoadingState } from '@/store/search-settings/slice';

export const setCurrentSearchSettingsAction = (currentFilterSort: SearchSettings) =>
    (dispatch: any) => dispatch(setCurrentSearchSettings(currentFilterSort));

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const getSearchSettingsAction = (): AppThunk =>
    async (dispatch, getState) => {
        try {
            const siteId = getState().websitesState.selectedWebsite.siteId;
            const response = await getList(siteId);
            if (response.status === 200) {
                dispatch(setSearchSettings(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const updateSearchSettingsAction = (searchSettings: SearchSettings): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
            const response = await update(siteId, searchSettings);
            if (response.status === 200) {
                dispatch(setSearchSettings(response.data));
                dispatch(handleSuccessAction({
                    messages: [translations.searchSettings!.editFormSnackbarUpdateLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };
