import { AppThunk } from '@/store';
import { emitEvent } from '@/hooks/useEventBus';
import { FieldSorts } from '@/models/FieldSorts';
import { getSearchSettingsAction } from '@/store/search-settings/action';
import { getList, create, update, remove, reorder } from '@/services/api/field-sorts';
import { getDisplayFieldSettingsAction } from '@/store/display-field-settings/action';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { setCurrentFieldSorts, setIsLoadingState, setFormState, FormAction, setFieldSorts, setTableState } from '@/store/field-sorts/slice';

const byOrder = (fieldSorts: FieldSorts[]): FieldSorts[] =>
    [...fieldSorts].sort((a, b) => a.order - b.order);

export const setCurrentFieldSortsAction = (currentFieldSort: FieldSorts | null) =>
    (dispatch: any) => {
        dispatch(setCurrentFieldSorts(currentFieldSort));
        emitEvent('URL_QUERY_SET', { key: 'editid', value: currentFieldSort?.id });
    };

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };

export const setTableStateAction = (activeId: number | string | null): AppThunk =>
    async (dispatch: any) =>
        await dispatch(setTableState(activeId));

export const getAllSortingDetailsAction = (): AppThunk =>
    async (dispatch) => {
        try {
            await Promise.all([
                dispatch(getDisplayFieldSettingsAction()),
                dispatch(getFieldSortsAction()),
                dispatch(getSearchSettingsAction())
            ]);
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const getFieldSortsAction = (): AppThunk =>
    async (dispatch, getState) => {
        try {
            const siteId = getState().websitesState.selectedWebsite.siteId;
            const response = await getList(siteId);
            if (response.status === 200) {
                dispatch(setFieldSorts(byOrder(response.data.fieldSorts)));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const createFieldSortsAction = (newFieldSorts: FieldSorts): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { websitesState: { selectedWebsite: { siteId } }, fieldSortsState: { fieldSorts }, translationState: { translations } } = getState();
            const response = await create(siteId, newFieldSorts);
            if (response.status === 200) {
                dispatch(setFieldSorts(byOrder([...fieldSorts, response.data])));
                dispatch(setTableStateAction(response.data.id ?? null));
                dispatch(handleSuccessAction({
                    messages: [translations.sorting!.createFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const updateFieldSortsAction = (fieldsortid: number, newFieldSorts: FieldSorts): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { websitesState: { selectedWebsite: { siteId } }, fieldSortsState: { fieldSorts }, translationState: { translations } } = getState();
            const response = await update(siteId, fieldsortid, newFieldSorts);
            if (response.status === 200) {
                dispatch(setFieldSorts(byOrder(fieldSorts.map(fieldSort => fieldSort.id === fieldsortid ? response.data : fieldSort))));
                dispatch(setTableStateAction(fieldsortid));
                dispatch(handleSuccessAction({
                    messages: [translations.sorting!.editFormSnackbarUpdateLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const removeFieldSortsAction = (fieldsortid: number): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { websitesState: { selectedWebsite: { siteId } }, fieldSortsState: { fieldSorts }, translationState: { translations } } = getState();
            const response = await remove(siteId, fieldsortid);
            if (response.status === 200) {
                dispatch(setFieldSorts(fieldSorts.filter(fieldSort => fieldSort.id !== fieldsortid)));
                dispatch(setTableStateAction(-1));
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translations.sorting!.deleteDialogSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const reorderFieldSortsAction = (newFieldSorts: FieldSorts[]): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
            dispatch(setFieldSorts(newFieldSorts));
            const newOrder = newFieldSorts.map((row: FieldSorts) => row.id!);
            const response = await reorder(siteId, newOrder);
            if (response.status === 200) {
                await dispatch(getFieldSortsAction());
                dispatch(handleSuccessAction({
                    messages: [translations.sorting!.reorderFormSnackbackSucessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true, throwError: true }));
        }
    };
