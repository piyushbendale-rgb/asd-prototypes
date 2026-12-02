import { AppThunk } from '@/store';
import { emitEvent } from '@/hooks/useEventBus';
import { QueryReplacement } from '@/models/QueryReplacement';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { getList, getForId, create, update, remove } from '@/services/api/query-replacement';
import { setQueryReplacements, setCurrentQueryReplacement, setIsLoadingState, FormAction, setFormState, setTableState, setCursorPaginationState } from '@/store/query-replacement/slice';

export const setCurrentQueryReplacementAction = (queryReplacement: QueryReplacement) =>
    (dispatch: any) => {
        dispatch(setCurrentQueryReplacement(queryReplacement));
        emitEvent('URL_QUERY_SET', { key: 'editid', value: queryReplacement?.id });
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

export const getQueryReplacementsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            queryReplacementsState: { cursorPaginationState: { pageSize, nextPageToken } }
        } = getState();
        try {
            const response = await getList(siteId, {
                pageSize,
                pageToken: nextPageToken
            });
            if (response.status === 200) {
                dispatch(setQueryReplacements(response.data.queryReplacements));
                dispatch(setCursorPaginationState({ nextPageToken: response.data.nextPageToken ?? null }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const getQueryReplacementForIdAction = (queryreplacementId: number): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getForId(siteId, queryreplacementId);
            if (response.status === 200) {
                dispatch(setCurrentQueryReplacement(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const createQueryReplacementAction = (newQueryReplacement: QueryReplacement): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, queryReplacementsState: { queryReplacements }, translationState: { translations } } = getState();
        try {
            const response = await create(siteId, newQueryReplacement);
            if (response.status === 200) {
                dispatch(setQueryReplacements([...queryReplacements, response.data]));
                dispatch(setTableStateAction(response.data.id ?? null, null, null));
                dispatch(handleSuccessAction({
                    messages: [translations.queryReplacements!.createFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const updateQueryReplacementAction = (queryreplacementId: number, newQueryReplacement: QueryReplacement): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, queryReplacementsState: { queryReplacements }, translationState: { translations } } = getState();
        try {
            const response = await update(siteId, queryreplacementId, newQueryReplacement);
            if (response.status === 200) {
                dispatch(setQueryReplacements(queryReplacements.map(queryReplacement => queryReplacement.id === queryreplacementId ? response.data : queryReplacement)));
                dispatch(setTableStateAction(queryreplacementId, null, null));
                dispatch(handleSuccessAction({
                    messages: [translations.queryReplacements!.editFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const removeQueryReplacementAction = (queryreplacementId: number): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, queryReplacementsState: { queryReplacements }, translationState: { translations } } = getState();
        try {
            const response = await remove(siteId, queryreplacementId);
            if (response.status === 200) {
                dispatch(setQueryReplacements(queryReplacements.filter(queryReplacement => queryReplacement.id !== queryreplacementId)));
                dispatch(setTableStateAction(-1, null, null));
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translations.queryReplacements!.deleteDialogSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
