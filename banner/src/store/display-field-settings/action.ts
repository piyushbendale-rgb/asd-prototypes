import { AppThunk } from '@/store';
import { emitEvent } from '@/hooks/useEventBus';
import FeaturePermissionName from '@/enums/feature-permission-name';
import { DisplayFieldSettings } from '@/models/DisplayFieldSettings';
import { getDetails, update } from '@/services/api/display-field-settings';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { setIsLoadingState, setDisplayFieldSettings, FormAction, setFormState, setCoreMappingActiveTabIndex } from '@/store/display-field-settings/slice';

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };
// This below code manages the tab index change for the Core Mapping section
export const setCoreMappingActiveTabIndexAction = (activeIndex?: number) =>
    (dispatch: any, getState: any) => {
        const { featurePermissionsState: { featurePermissions } } = getState();
        const tabs = ['standard-mappings', 'personalization-mappings'];
        if (featurePermissions[FeaturePermissionName.CONVERSATIONAL_SEARCH_ENABLED]) {
            tabs.push('semantic-input-fields');
            tabs.push('context-mappings');
        }
        if (featurePermissions[FeaturePermissionName.HYBRID_SEARCH_ENABLED]) {
            tabs.push('semantic-input-fields');
        }
        const tabFromUrl = new URLSearchParams(window.location.search).get('tab');
        const indexFromUrl = tabs.indexOf(tabFromUrl || '');
        const finalIndex = activeIndex ?? (indexFromUrl !== -1 ? indexFromUrl : 0);

        dispatch(setCoreMappingActiveTabIndex(finalIndex));
        emitEvent('URL_QUERY_SET', { key: 'tab', value: tabs[finalIndex] });
    };

export const getDisplayFieldSettingsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getDetails(siteId);
            if (response.status === 200) {
                dispatch(setDisplayFieldSettings(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const updateDisplayFieldSettingsAction = (displayFieldSettings: DisplayFieldSettings): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        try {
            const response = await update(siteId, displayFieldSettings);
            if (response.status === 200) {
                dispatch(setDisplayFieldSettings(response.data));
                dispatch(handleSuccessAction({
                    messages: [translations.coreMappings!.editFieldMappingsFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true, showSnackbar: true }));
        }
    };
