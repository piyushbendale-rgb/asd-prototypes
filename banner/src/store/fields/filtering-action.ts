import { AppThunk } from '@/store';
import { Field } from '@/models/Field';
import { emitEvent } from '@/hooks/useEventBus';
import { update, reorder } from '@/services/api/fields';
import { getFieldsAction } from '@/store/fields/action';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { setIsLoadingState, setFormState, FormAction, setCurrentField, setFilters, setFilteringActiveTabIndex, setPinnedFiltersTableState, setSmartSortedFiltersTableState, setFilterActionType, FilterAction, setFieldMapByKeyId } from '@/store/fields/slice';

export const setCurrentFilteringFieldAction = (currentFieldSort: Field) =>
    (dispatch: any) => {
        dispatch(setCurrentField(currentFieldSort));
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

export const setFilteringActiveTabIndexAction = (activeIndex?: number) =>
    (dispatch: any) => {
        const tabs = ['pinned', 'smart-sorted'];
        const tabFromUrl = new URLSearchParams(window.location.search).get('tab');
        const indexFromUrl = tabs.indexOf(tabFromUrl || '');
        const finalIndex = activeIndex ?? (indexFromUrl !== -1 ? indexFromUrl : 0);

        dispatch(setFilteringActiveTabIndex(finalIndex));
        emitEvent('URL_QUERY_SET', { key: 'tab', value: tabs[finalIndex] });
    };

export const setFilteringActionTypeAction = (filterActionType: FilterAction) =>
    (dispatch: any) => dispatch(setFilterActionType(filterActionType));

export const setPinnedFiltersTableStateAction = (activeId: number | string | null): AppThunk =>
    async (dispatch: any) =>
        await dispatch(setPinnedFiltersTableState(activeId));

export const setSmartSortedFiltersTableStateAction = (activeId: number | string | null): AppThunk =>
    async (dispatch: any) =>
        await dispatch(setSmartSortedFiltersTableState(activeId));

export const getFilteringAction = (shouldFetchData: boolean = true): AppThunk =>
    async (dispatch) => {
        try {
            if (shouldFetchData)
                await dispatch(getFieldsAction());

            dispatch(setFilters());
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const updateFilteringFieldAction = (fieldId: number, newField: Field): AppThunk =>
    async (dispatch, getState) => {
        try {
            const {
                websitesState: { selectedWebsite: { siteId } },
                translationState: { translations },
                fieldsState: { fieldMapByKeyId, filterActionType }
            } = getState();

            const response = await update(siteId, fieldId, newField);
            if (response.status === 200) {
                dispatch(setFilteringActiveTabIndexAction(newField.order !== null ? 0 : 1));
                (newField.order === null)
                    ? await dispatch(setSmartSortedFiltersTableStateAction(filterActionType === 'DELETE_FILTER' ? -1 : newField?.id ?? 0))
                    : await dispatch(setPinnedFiltersTableStateAction(filterActionType === 'DELETE_FILTER' ? -1 : newField?.id ?? 0));

                await dispatch(setFieldMapByKeyId({ ...fieldMapByKeyId, [fieldId]: { ...newField, ...response.data } }));
                dispatch(setFilters());
                dispatch(handleSuccessAction({
                    messages: [filterActionType === 'CREATE_FILTER' ?
                        translations.filtering!.createFormSnackbarSuccessLabel
                        : filterActionType === 'EDIT_FILTER' ?
                            translations.filtering!.editFormSnackbarUpdateLabel
                            : translations.filtering!.deleteDialogSnackbarSuccessLabel
                    ]
                }));
            }
        } catch (err) {
            const filterActionType = getState().fieldsState.filterActionType;
            dispatch(handleErrorAction({ error: err as Error, ...(filterActionType === 'DELETE_FILTER' ? { showSnackbar: true } : { throwError: true }) }));
        }
    };

export const reorderFilteringFieldsAction = (fields: Field[]): AppThunk =>
    async (dispatch, getState) => {
        try {

            const {
                websitesState: { selectedWebsite: { siteId } },
                translationState: { translations },
                fieldsState: { fieldMapByKeyId }
            } = getState();

            const updatedFields = fields.reduce(
                (acc, field, index) => {
                    const id = field.id ?? 0;
                    acc.fieldIds.push(id);
                    acc.fieldMapById[id] = { ...field, order: index };
                    return acc;
                },
                {
                    fieldIds: [] as Array<number>,
                    fieldMapById: {} as Record<number, Field>
                }
            );

            const response = await reorder(siteId, updatedFields.fieldIds);
            if (response.status === 200) {
                dispatch(setFieldMapByKeyId({ ...fieldMapByKeyId, ...updatedFields.fieldMapById }));
                dispatch(setFilters());
                dispatch(handleSuccessAction({
                    messages: [translations.filtering!.reorderFormSnackbackSucessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true, throwError: true }));
        }
    };
