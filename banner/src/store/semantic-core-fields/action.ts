import { AppThunk } from '@/store';
import { SemanticCoreField } from '@/models/SemanticCoreField';
import { getDetails, update } from '@/services/api/semantic-core-fields';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { setIsLoadingState, setSemanticCoreFields, setFormState, FormAction } from '@/store/semantic-core-fields/slice';

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };

export const getSemanticCoreFieldsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getDetails(siteId);
            if (response.status === 200) {
                dispatch(setSemanticCoreFields(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const updateSemanticCoreFieldsAction = (semanticCoreFields: SemanticCoreField): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        try {
            const response = await update(siteId, semanticCoreFields);
            if (response.status === 200) {
                dispatch(setSemanticCoreFields(response.data));
                dispatch(handleSuccessAction({
                    messages: [translations.coreMappings!.editSemanticMappingsFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };
