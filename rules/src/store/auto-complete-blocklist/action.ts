import { AppThunk } from '@/store';
import { emitEvent } from '@/hooks/useEventBus';
import { AutoCompleteBlockList } from '@/models/AutoCompleteBlockList';
import { create, update, remove, getList } from '@/services/api/autocomplete-blocklist';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { setAutoCompleteBlockList, setCurrentAutoCompleteBlockList, setIsLoadingState, setTableState, setCursorPaginationState, FormAction, setFormState } from '@/store/auto-complete-blocklist/slice';

export const setCurrentAutoCompleteBlockListAction = (autoCompleteBlockList: AutoCompleteBlockList) => 
(dispatch: any) => {
    dispatch(setCurrentAutoCompleteBlockList(autoCompleteBlockList));
    emitEvent('URL_QUERY_SET', { key: 'editid', value: autoCompleteBlockList?.id });
};

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };


export const setTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean, id: string }> | null
): AppThunk =>
    async (dispatch: any) =>
        await dispatch(setTableState({ activeId, pagination, sorting }));

export const getAutoCompleteBlockListAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            autoCompleteBlockListState: { cursorPaginationState: { pageSize, nextPageToken } }
        } = getState();
        try {
            const response = await getList(siteId, {
                pageSize,
                pageToken: nextPageToken
            });
            if (response.status === 200) {
                dispatch(setAutoCompleteBlockList(response.data.autocompleteBlocklists));
                dispatch(setCursorPaginationState({ nextPageToken: response.data.nextPageToken ?? null }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const createAutoCompleteBlockListAction = (newAutoCompleteBlockList: AutoCompleteBlockList): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, autoCompleteBlockListState: { autoCompleteBlockList }, translationState: { translations } } = getState();
        try {
            const response = await create(siteId, newAutoCompleteBlockList);
            if (response.status === 200) {
                dispatch(setAutoCompleteBlockList([...autoCompleteBlockList, response.data]));
                dispatch(setTableStateAction(response.data.id ?? null, null, null));
                dispatch(handleSuccessAction({
                    messages: [translations.autoComplete!.createExcludeTermsFormSnackbarsuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const updateAutoCompleteBlockListAction = (autoCompleteBlockListId: number, newAutoCompleteBlockList: AutoCompleteBlockList): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, autoCompleteBlockListState: { autoCompleteBlockList }, translationState: { translations } } = getState();
        try {
            const response = await update(siteId, newAutoCompleteBlockList);
            if (response.status === 200) {
                dispatch(setAutoCompleteBlockList(autoCompleteBlockList.map(blockListItem => blockListItem.id === autoCompleteBlockListId ? response.data : blockListItem)));
                dispatch(setTableStateAction(autoCompleteBlockListId, null, null));
                dispatch(handleSuccessAction({
                    messages: [translations.autoComplete!.editExcludeTermFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const removeAutoCompleteBlockListAction = (autoCompleteBlockListId: number): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, autoCompleteBlockListState: { autoCompleteBlockList }, translationState: { translations } } = getState();
        try {
            const response = await remove(siteId, autoCompleteBlockListId);
            if (response.status === 200) {
                dispatch(setAutoCompleteBlockList(autoCompleteBlockList.filter(blockListItem => blockListItem.id !== autoCompleteBlockListId)));
                dispatch(setTableStateAction(-1, null, null));
                dispatch(handleSuccessAction({
                    messages: [translations.autoComplete!.deleteExcludeTermDialogSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };
