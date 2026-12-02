import { AppThunk } from '@/store';
import { PersonalizationCoreFields } from '@/models/PersonalizationCoreFields';
import { getDetails, update } from '@/services/api/personalization-core-fields';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { setIsLoadingState, setPersonalizationCoreFields, setFormState, FormAction } from '@/store/personalization-core-fields/slice';

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };

export const getPersonalizationCoreFieldsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getDetails(siteId);
            if (response.status === 200) {
                dispatch(setPersonalizationCoreFields(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const updatePersonalizationCoreFieldsAction = (personalizationCoreFields: PersonalizationCoreFields): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        try {
            const response = await update(siteId, personalizationCoreFields);
            if (response.status === 200) {
                dispatch(setPersonalizationCoreFields(response.data));
                dispatch(handleSuccessAction({
                    messages: [translations.coreMappings!.editPersonalizationMappingsFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };
