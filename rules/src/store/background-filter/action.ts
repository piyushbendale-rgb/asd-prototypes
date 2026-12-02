import { AppThunk } from '@/store';
import { emitEvent } from '@/hooks/useEventBus';
import { BackgroundFilter } from '@/models/BackgroundFilter';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { getList, getForId, create, update, remove } from '@/services/api/background-filters';
import { setBackgroundFilters, setCurrentBackgroundFilter, setIsLoadingState, setFormState, FormAction, setTableState, setCursorPaginationState, setBackgroundConfigurationsActiveTabIndex } from '@/store/background-filter/slice';

export const setCurrentBackgroundFilterAction = (filter: BackgroundFilter) =>
    (dispatch: any) => {
        dispatch(setCurrentBackgroundFilter(filter));
        emitEvent('URL_QUERY_SET', { key: 'editid', value: filter?.id });
    };

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };
// This below code manages the tab index change for the Background Configurations section
export const setBackgroundConfigurationsActiveTabIndexAction = (activeIndex?: number) =>
    (dispatch: any) => {
        const tabs = ['background-filters', 'hard-sorts'];
        const tabFromUrl = new URLSearchParams(window.location.search).get('tab');
        const indexFromUrl = tabs.indexOf(tabFromUrl || '');
        const finalIndex = activeIndex ?? (indexFromUrl !== -1 ? indexFromUrl : 0);

        dispatch(setBackgroundConfigurationsActiveTabIndex(finalIndex));
        emitEvent('URL_QUERY_SET', { key: 'tab', value: tabs[finalIndex] });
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

export const getBackgroundFiltersAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            backgroundFiltersState: { cursorPaginationState: { pageSize, nextPageToken } }
        } = getState();
        try {
            const response = await getList(siteId, {
                pageSize,
                pageToken: nextPageToken
            });
            if (response.status === 200) {
                dispatch(setBackgroundFilters(response.data.backgroundFilters));
                dispatch(setCursorPaginationState({ nextPageToken: response.data.nextPageToken ?? null }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const getBackgroundFilterForIdAction = (filterId: number): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getForId(siteId, filterId);
            if (response.status === 200) {
                dispatch(setCurrentBackgroundFilter(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const createBackgroundFilterAction = (newBgFilter: BackgroundFilter): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, backgroundFiltersState: { backgroundFilters }, translationState: { translations } } = getState();
        try {
            const response = await create(siteId, newBgFilter);
            if (response.status === 200) {
                dispatch(setBackgroundFilters([...backgroundFilters, response.data]));
                dispatch(setTableStateAction(response.data.id ?? null, null, null));
                dispatch(handleSuccessAction({
                    messages: [translations.backgroundConfigurations!.snackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const updateBackgroundFilterAction = (filterId: number, newBgFilter: BackgroundFilter): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, backgroundFiltersState: { backgroundFilters }, translationState: { translations } } = getState();
        try {
            const response = await update(siteId, filterId, newBgFilter);
            if (response.status === 200) {
                dispatch(setBackgroundFilters(backgroundFilters.map(backgroundFilter => backgroundFilter.id === filterId ? response.data : backgroundFilter)));
                dispatch(setTableStateAction(filterId, null, null));
                dispatch(handleSuccessAction({
                    messages: [translations.backgroundConfigurations!.editFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const removeBackgroundFilterAction = (filterId: number): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, backgroundFiltersState: { backgroundFilters }, translationState: { translations } } = getState();
        try {
            const response = await remove(siteId, filterId);
            if (response.status === 200) {
                dispatch(setBackgroundFilters(backgroundFilters.filter(backgroundFilter => backgroundFilter.id !== filterId)));
                dispatch(setTableStateAction(-1, null, null));
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translations.backgroundConfigurations!.deleteDialogSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
