import { AppThunk } from '@/store';
import { emitEvent } from '@/hooks/useEventBus';
import { AutoCompleteCurations } from '@/models/AutoCompleteCurations';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { getList, create, update, remove, reorder } from '@/services/api/autocomplete-curations';
import { FormAction, setIsLoadingState, setFormState, setAutoCompleteActiveTabIndexState, setAutoCompleteCurations, setTableState, setCursorPaginationState, setCurrentAutoCompleteCuration } from '@/store/auto-complete-curations/slice';

const byPriority = (curations: AutoCompleteCurations[]): AutoCompleteCurations[] =>
    [...curations].sort((a, b) => a.priority - b.priority);

export const setCurrentAutoCompleteCurationsAction = (autoCompleteCurations: AutoCompleteCurations) =>
    (dispatch: any) => {
        dispatch(setCurrentAutoCompleteCuration(autoCompleteCurations));
        emitEvent('URL_QUERY_SET', { key: 'editid', value: autoCompleteCurations?.id });
    };

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };

export const setAutoCompleteActiveTabIndexAction = (
    activeIndex?: number
) =>
    (dispatch: any) => {
        const tabs = ['custom-popular-searches', 'excluded-terms'];
        const tabFormUrl = new URLSearchParams(window.location.search).get('tab');
        const indexFromUrl = tabs.indexOf(tabFormUrl || '');
        const finalIndex = activeIndex ?? (indexFromUrl !== -1 ? indexFromUrl : 0);
        dispatch(setAutoCompleteActiveTabIndexState(finalIndex));
        emitEvent('URL_QUERY_SET', { key: 'tab', value: tabs[finalIndex] });
    };

export const setTableStateAction = (activeId: number | string | null): AppThunk =>
    async (dispatch: any) =>
        await dispatch(setTableState(activeId));

export const getAutoCompleteCurationsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            autoCompleteCurationsState: { cursorPaginationState: { pageSize, nextPageToken } }
        } = getState();
        try {
            const response = await getList(siteId, {
                pageSize,
                pageToken: nextPageToken
            });
            if (response.status === 200) {
                dispatch(setAutoCompleteCurations(byPriority(response.data.autocompleteCurations)));
                dispatch(setCursorPaginationState({ nextPageToken: response.data.nextPageToken ?? null }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const createAutoCompleteCurationsAction = (newAutoCompleteCuration: AutoCompleteCurations): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, autoCompleteCurationsState: { autoCompleteCurations }, translationState: { translations } } = getState();
        try {
            const response = await create(siteId, newAutoCompleteCuration);
            if (response.status === 200) {
                dispatch(setAutoCompleteCurations(byPriority([...autoCompleteCurations, response.data])));
                dispatch(setTableStateAction(response.data.id ?? null));
                dispatch(handleSuccessAction({
                    messages: [translations.autoComplete!.createCustomPopularSearchesFormSnackbarsuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const updateAutoCompleteCurationsAction = (autoCompleteCurationsId: number, newAutoCompleteCuration: AutoCompleteCurations): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, autoCompleteCurationsState: { autoCompleteCurations }, translationState: { translations } } = getState();
        try {
            const response = await update(siteId, autoCompleteCurationsId, newAutoCompleteCuration);
            if (response.status === 200) {
                dispatch(setAutoCompleteCurations(byPriority(autoCompleteCurations.map(curation => curation.id === autoCompleteCurationsId ? response.data : curation))));
                dispatch(setTableStateAction(autoCompleteCurationsId));
                dispatch(handleSuccessAction({
                    messages: [translations.autoComplete!.editCustomPopularSearchFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const removeAutoCompleteCurationsAction = (autoCompleteCurationsId: number): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, autoCompleteCurationsState: { autoCompleteCurations }, translationState: { translations } } = getState();
        try {
            const response = await remove(siteId, autoCompleteCurationsId);
            if (response.status === 200) {
                dispatch(setAutoCompleteCurations(autoCompleteCurations.filter(curation => curation.id !== autoCompleteCurationsId)));
                dispatch(setTableStateAction(-1));
                dispatch(handleSuccessAction({
                    messages: [translations.autoComplete!.deleteCustomPopularSearchDialogSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const reorderAutoCompleteCurationsAction = (newAutoCompleteCuration: AutoCompleteCurations[]): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
            dispatch(setAutoCompleteCurations(newAutoCompleteCuration));
            const newOrder = newAutoCompleteCuration.map((row: AutoCompleteCurations) => row.id!);
            const response = await reorder(siteId, newOrder);
            if (response.status === 200) {
                dispatch(setAutoCompleteCurations(byPriority(newAutoCompleteCuration.map((r: AutoCompleteCurations, index) => ({ ...r, priority: index })))));
                dispatch(handleSuccessAction({
                    messages: [translations.autoComplete!.reorderCustomPopularSearchesSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true, throwError: true }));
        }
    };
