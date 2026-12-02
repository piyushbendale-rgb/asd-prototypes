import { AppThunk } from '@/store';
import { DevNote } from '@/models/DevNote';
import { getForSiteId, create, update } from '@/services/api/dev-notes';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { setIsLoadingState, setdevNote, setFormState, FormAction } from '@/store/dev-notes/slice';

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };

export const getDevNoteAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getForSiteId(siteId);
            if (response.status === 200) {
                dispatch(setdevNote(response.data));
            }
        } catch (err) {
            // If Error is 404 then we are skipping it
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true, skipErrorCodes: [404] }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const createDevNoteAction = (devNote: DevNote): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        try {
            const response = await create(siteId, devNote);
            if (response.status === 200) {
                dispatch(setdevNote(response.data));
                dispatch(handleSuccessAction({
                    messages: [translations.devNote!.editFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const updateDevNoteAction = (devNote: DevNote): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        try {
            const response = await update(siteId, devNote);
            if (response.status === 200) {
                dispatch(setdevNote(response.data));
                dispatch(handleSuccessAction({
                    messages: [translations.devNote!.editFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
