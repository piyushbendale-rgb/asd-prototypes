import { AppThunk } from '@/store';
import { emitEvent } from '@/hooks/useEventBus';
import { IgnoreTerms } from '@/models/IgnoreTerms';
import { getList, getForId, create, update, remove } from '@/services/api/ignore-terms';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { setCurrentIgnoreTerm, setIsLoadingState, setFormState, FormAction, setIgnoreTerms, setTableState, setCursorPaginationState } from '@/store/ignore-terms/slice';

export const setCurrentIgnoreTermsAction = (ignoreTerm: IgnoreTerms) =>
    (dispatch: any) => {
        dispatch(setCurrentIgnoreTerm(ignoreTerm));
        emitEvent('URL_QUERY_SET', { key: 'editid', value: ignoreTerm?.id });
    };

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const setTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean, id: string }> | null): AppThunk =>
    async (dispatch: any) =>
        await dispatch(setTableState({ activeId, pagination, sorting }));

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };

export const getIgnoreTermsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            ignoreTermsState: { cursorPaginationState: { pageSize, nextPageToken } }
        } = getState();
        try {
            const response = await getList(siteId, {
                pageSize,
                pageToken: nextPageToken
            });
            if (response.status === 200) {
                dispatch(setIgnoreTerms(response.data.ignoreTerms));
                dispatch(setCursorPaginationState({ nextPageToken: response.data.nextPageToken ?? null }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const getIgnoreTermIdAction = (ignoretermsId: number): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getForId(siteId, ignoretermsId);
            if (response.status === 200) {
                dispatch(setCurrentIgnoreTerm(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const createIgnoreTermAction = (newIgnoreTerms: IgnoreTerms): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, ignoreTermsState: { ignoreTerms }, translationState: { translations } } = getState();
        try {
            const response = await create(siteId, newIgnoreTerms);
            if (response.status === 200) {
                dispatch(setIgnoreTerms([...ignoreTerms, response.data]));
                dispatch(setTableStateAction(response.data.id ?? null, null, null));
                dispatch(handleSuccessAction({
                    messages: [translations.ignoreTerms!.createFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const updateIgnoreTermAction = (ignoretermsId: number, newIgnoreTerms: IgnoreTerms): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, ignoreTermsState: { ignoreTerms }, translationState: { translations } } = getState();
        try {
            const response = await update(siteId, ignoretermsId, newIgnoreTerms);
            if (response.status === 200) {
                dispatch(setIgnoreTerms(ignoreTerms.map(ignoreTerm => ignoreTerm.id === ignoretermsId ? response.data : ignoreTerm)));
                dispatch(setTableStateAction(ignoretermsId, null, null));
                dispatch(handleSuccessAction({
                    messages: [translations.ignoreTerms!.editFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const removeIgnoreTermAction = (ignoretermsId: number): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, ignoreTermsState: { ignoreTerms }, translationState: { translations } } = getState();
        try {
            const response = await remove(siteId, ignoretermsId);
            if (response.status === 200) {
                dispatch(setIgnoreTerms(ignoreTerms.filter(ignoreTerm => ignoreTerm.id !== ignoretermsId)));
                dispatch(setTableStateAction(-1, null, null));
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translations.ignoreTerms!.deleteDialogSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
