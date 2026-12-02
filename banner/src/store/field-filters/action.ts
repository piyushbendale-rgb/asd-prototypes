import { AppThunk } from '@/store';
import { emitEvent } from '@/hooks/useEventBus';
import { FieldFilter } from '@/models/FieldFilter';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { getList, getForId, create, update, remove } from '@/services/api/field-filters';
import { setFieldFilters, setCurrentFieldFilter, setIsLoadingState, FormAction, setFormState, setTableState } from '@/store/field-filters/slice';

export const setCurrentFieldFilterAction = (fieldFilter: FieldFilter | null) =>
    (dispatch: any) => {
        dispatch(setCurrentFieldFilter(fieldFilter));
        emitEvent('URL_QUERY_SET', { key: 'editid', value: fieldFilter?.id });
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

export const getFieldFiltersAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, fieldFiltersState: { fieldFilterClass } } = getState();
        try {
            const response = await getList(siteId);
            if (response.status === 200) {
                const allowedFieldFilterClasses = Object.values(fieldFilterClass);
                const filterData = response.data.fieldModifiers.filter(item => allowedFieldFilterClasses.includes(item.class));
                dispatch(setFieldFilters(filterData));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const getFieldFilterForIdAction = (keywordId: number): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getForId(siteId, keywordId);
            if (response.status === 200) {
                dispatch(setCurrentFieldFilter(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const createFieldFilterAction = (newFieldFilter: FieldFilter): AppThunk =>
    async (dispatch, getState) => {
        const {
            translationState: { translations },
            fieldFiltersState: { fieldFilters },
            websitesState: { selectedWebsite: { siteId } },
        } = getState();
        try {
            const response = await create(siteId, newFieldFilter);
            if (response.status === 200) {
                dispatch(setTableStateAction(response.data.id ?? null, null, null));
                dispatch(setFieldFilters([...fieldFilters, response.data]));
                dispatch(handleSuccessAction({
                    messages: [translations.fieldFilters!.createFormSnackbarsuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const updateFieldFilterAction = (filterId: number, newFieldFilter: FieldFilter): AppThunk =>
    async (dispatch, getState) => {
        const {
            translationState: { translations },
            fieldFiltersState: { fieldFilters },
            websitesState: { selectedWebsite: { siteId } },
        } = getState();
        try {
            const response = await update(siteId, filterId, newFieldFilter);
            if (response.status === 200) {
                dispatch(setTableStateAction(filterId, null, null));
                dispatch(setFieldFilters(fieldFilters.map(ff => ff.id === filterId ? response.data : ff)));
                dispatch(handleSuccessAction({
                    messages: [translations.fieldFilters!.editFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const removeFieldFilterAction = (filterId: number): AppThunk =>
    async (dispatch, getState) => {
        const {
            translationState: { translations },
            fieldFiltersState: { fieldFilters },
            websitesState: { selectedWebsite: { siteId } },
        } = getState();
        try {
            const response = await remove(siteId, filterId);
            if (response.status === 200) {
                dispatch(setTableStateAction(-1, null, null));
                dispatch(setFieldFilters(fieldFilters.filter(ff => ff.id !== filterId)));
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translations.fieldFilters!.deleteDialogSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
