import { AppThunk } from '@/store';
import { emitEvent } from '@/hooks/useEventBus';
import { ExactMatch } from '@/models/ExactMatch';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { getList, getForId, create, update, remove } from '@/services/api/exact-matches';
import { setExactMatches, setCurrentExactMatch, setIsLoadingState, FormAction, setFormState, setTableState, setCursorPaginationState } from '@/store/exact-match/slice';

export const setCurrentExactMatchAction = (exactMatch: ExactMatch) =>
    (dispatch: any) => {
        dispatch(setCurrentExactMatch(exactMatch));
        emitEvent('URL_QUERY_SET', { key: 'editid', value: exactMatch?.id });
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

export const getExactMatchesAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            exactMatchesState: { cursorPaginationState: { pageSize, nextPageToken } }
        } = getState();
        try {
            const response = await getList(siteId, {
                pageSize,
                pageToken: nextPageToken
            });
            if (response.status === 200) {
                dispatch(setExactMatches(response.data.exactMatches));
                dispatch(setCursorPaginationState({ nextPageToken: response.data.nextPageToken ?? null }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const getExactMatchForIdAction = (keywordId: number): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getForId(siteId, keywordId);
            if (response.status === 200) {
                dispatch(setCurrentExactMatch(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const createExactMatchAction = (newExactMatch: ExactMatch): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, exactMatchesState: { exactMatches }, translationState: { translations } } = getState();
        try {
            const response = await create(siteId, newExactMatch);
            if (response.status === 200) {
                dispatch(setExactMatches([...exactMatches, response.data]));
                dispatch(setTableStateAction(response.data.id ?? null, null, null));
                dispatch(handleSuccessAction({
                    messages: [translations.exactMatch!.createFormSnackbarsuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const updateExactMatchAction = (keywordId: number, newExactMatch: ExactMatch): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, exactMatchesState: { exactMatches }, translationState: { translations } } = getState();
        try {
            const response = await update(siteId, keywordId, newExactMatch);
            if (response.status === 200) {
                dispatch(setExactMatches(exactMatches.map(exactMatch => exactMatch.id === keywordId ? response.data : exactMatch)));
                dispatch(setTableStateAction(keywordId, null, null));
                dispatch(handleSuccessAction({
                    messages: [translations.exactMatch!.editFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const removeExactMatchAction = (keywordId: number): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, exactMatchesState: { exactMatches }, translationState: { translations } } = getState();
        try {
            const response = await remove(siteId, keywordId);
            if (response.status === 200) {
                dispatch(setExactMatches(exactMatches.filter(exactMatch => exactMatch.id !== keywordId)));
                dispatch(setTableStateAction(-1, null, null));
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translations.exactMatch!.deleteDialogSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
