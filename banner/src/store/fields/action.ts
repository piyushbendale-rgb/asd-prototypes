import { AppThunk } from '@/store';
import { Field } from '@/models/Field';
import { handleErrorAction } from '@/store/responseHandling/action';
import { getList, getFieldStats, getForId } from '@/services/api/fields';
import { setCursorPaginationState, setFieldMapByKeyId, setFields, setFieldStats, setIsLoadingState, setIsFieldsStateLoadingState } from '@/store/fields/slice';

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const toggleIsFieldsStateLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsFieldsStateLoadingState(isLoading));
    };

export const getFieldsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } }
        } = getState();

        try {
            const allFields: Field[] = [];
            let pageToken: string | null = null;

            do {
                const { fieldsState: { cursorPaginationState: { pageSize, nextPageToken } } } = getState();
                const response = await getList(siteId, { missing: false, pageSize, pageToken: nextPageToken });

                if (response.status === 200) {
                    allFields.push(...response.data.fields);
                    pageToken = response.data.nextPageToken || null;
                    dispatch(setCursorPaginationState({ nextPageToken: pageToken }));
                }
            } while (pageToken);

            dispatch(setFields(allFields));
        } catch (err) {
            dispatch(setCursorPaginationState({ nextPageToken: null }));
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
            dispatch(toggleIsFieldsStateLoadingAction(false));
        }
    };


export const getFieldForIdAction = (fieldId: number): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            fieldsState: { fieldMapByKeyId }
        } = getState();

        try {
            const response = await getForId(siteId, fieldId);
            if (response.status === 200) {
                dispatch(setFieldMapByKeyId({ ...fieldMapByKeyId, [fieldId]: response.data }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const getFieldStatsAction = (fieldname: string): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { id, siteId } } } = getState();
        try {
            const response = await getFieldStats(siteId, { index: `${id}`, field: fieldname });
            if (response.status === 200) {
                dispatch(setFieldStats(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsFieldsStateLoadingAction(false));
        }
    };

export const getMultipleFieldStatsAction = (fieldNames: string[]): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { id, siteId } } } = getState();
        try {
            await Promise.all(
                fieldNames.map(async (fieldName) => {
                    const response = await getFieldStats(siteId, { index: `${id}`, field: fieldName });
                    if (response.status === 200) {
                        dispatch(setFieldStats(response.data));
                    }
                })
            );
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsFieldsStateLoadingAction(false));
        }
    };
