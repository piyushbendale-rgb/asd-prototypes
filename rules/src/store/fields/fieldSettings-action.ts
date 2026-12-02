import { AppThunk } from '@/store';
import debounce from 'lodash/debounce';
import { Field } from '@/models/Field';
import { update } from '@/services/api/fields';
import { getFieldForIdAction } from '@/store/fields/action';
import { handleErrorAction } from '@/store/responseHandling/action';
import SearchConfigurationName from '@/enums/search-configuration-name';
import SearchConfigurationType from '@/enums/search-configuration-type';
import { createOrUpdateMultipleSearchConfigurationsAction } from '@/store/search-configurations/action';
import { FieldSettingsChangesStatus, setFieldSettingsEditingMode, setFieldSettingsChangesStatus, setFieldSettingsTableState, setFieldMapByKeyId } from '@/store/fields/slice';

let debouncedReset: ReturnType<typeof debounce> | null = null;

export const setFieldSettingsChangesStatusAction = (status: FieldSettingsChangesStatus): AppThunk =>
    (dispatch) => {
        dispatch(setFieldSettingsChangesStatus(status));

        if (status === 'SAVED') {
            if (debouncedReset) debouncedReset.cancel();

            debouncedReset = debounce(() => {
                dispatch(setFieldSettingsChangesStatus('INITIAL'));
            }, 800);

            debouncedReset();
        }
    };

export const setFieldSettingsEditingModeAction = (mode: boolean | null): AppThunk =>
    (dispatch: any) => dispatch(setFieldSettingsEditingMode(mode));

export const setFieldSettingsTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean, id: string }> | null): AppThunk =>
    async (dispatch: any) =>
        await dispatch(setFieldSettingsTableState({ activeId, pagination, sorting }));

export const updateFieldAction = (fieldId: number, updatedFieldAttributes: Partial<Field>): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, fieldsState: { fieldMapByKeyId }, feedsState: { firstFeed } } = getState();
        const updatedField = { ...fieldMapByKeyId[fieldId], ...updatedFieldAttributes };
        try {
            dispatch(setFieldSettingsTableStateAction(fieldId, null, null));
            dispatch(setFieldSettingsChangesStatusAction('SAVING'));
            const response = await update(siteId, fieldId, updatedField);
            if (response.status === 200) {
                await dispatch(setFieldMapByKeyId({ ...fieldMapByKeyId, [fieldId]: { ...updatedField, ...response.data } }));
                dispatch(setFieldSettingsChangesStatusAction('SAVED'));
                //TODO: Add debouncing of request
                await dispatch(createOrUpdateMultipleSearchConfigurationsAction([{
                    type: SearchConfigurationType.INDEX,
                    feedId: firstFeed?.id ?? 0,
                    name: SearchConfigurationName.INDEXABLE,
                    value: '1'
                }], '', false));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true, showSnackbar: true }));
            dispatch(getFieldForIdAction(fieldId));
        }
    };
