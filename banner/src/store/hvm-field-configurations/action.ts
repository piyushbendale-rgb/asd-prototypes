import { AppThunk } from '@/store';
import { emitEvent } from '@/hooks/useEventBus';
import { HVMFieldConfigurations } from '@/models/HVMFieldConfigurations';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { getList, create, update, remove, reorder } from '@/services/api/hvm-field-configurations';
import { setIsLoadingState, setHVMFieldConfigurations, setFormState, FormAction, setCurrentHVMFieldConfigurations, setTableState } from '@/store/hvm-field-configurations/slice';

export const setCurrentHVMFieldConfigurationsAction = (currentHVMFieldConfigurations: HVMFieldConfigurations | null) =>
    (dispatch: any) => {
        dispatch(setCurrentHVMFieldConfigurations(currentHVMFieldConfigurations));
        emitEvent('URL_QUERY_SET', { key: 'editid', value: currentHVMFieldConfigurations?.id });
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

export const getHVMFieldConfigurationsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getList(siteId);
            if (response.status === 200) {
                const sortedHVMFieldConfigurations = response.data.sort((a, b) => a.priority - b.priority);
                dispatch(setHVMFieldConfigurations(sortedHVMFieldConfigurations));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const createHVMFieldConfigurationsAction = (newHVMFieldConfigurations: HVMFieldConfigurations): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        try {
            const response = await create(siteId, newHVMFieldConfigurations);
            if (response.status === 200) {
                dispatch(setTableStateAction(response.data.id as number));
                await dispatch(getHVMFieldConfigurationsAction());
                dispatch(handleSuccessAction({
                    messages: [translations.coreMappings!.createConversationalMappingFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const updateHVMFieldConfigurationsAction = (HVMFieldConfigurationsFieldId: number, HVMFieldConfigurationsFields: HVMFieldConfigurations): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        try {
            const response = await update(siteId, HVMFieldConfigurationsFieldId, HVMFieldConfigurationsFields);
            if (response.status === 200) {
                dispatch(setTableStateAction(HVMFieldConfigurationsFieldId));
                await dispatch(getHVMFieldConfigurationsAction());
                dispatch(handleSuccessAction({
                    messages: [translations.coreMappings!.editConversationalMappingFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const removeHVMFieldConfigurationsAction = (HVMFieldConfigurationsFieldId: number): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
            const response = await remove(siteId, HVMFieldConfigurationsFieldId);
            if (response.status === 200) {
                dispatch(setTableStateAction(-1));
                await dispatch(getHVMFieldConfigurationsAction());
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translations.coreMappings!.deleteConversationalMappingFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const reorderHVMFieldConfigurationsAction = (newHVMFieldConfigurations: HVMFieldConfigurations[]): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
            dispatch(setHVMFieldConfigurations(newHVMFieldConfigurations));
            const newOrder = newHVMFieldConfigurations.map((row: HVMFieldConfigurations) => row.id!);
            const response = await reorder(siteId, newOrder);
            if (response.status === 200) {
                await dispatch(getHVMFieldConfigurationsAction());
                dispatch(handleSuccessAction({
                    messages: [translations.coreMappings!.reorderConversationalMappingFormSnackbackSucessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true, throwError: true }));
        }
    };
