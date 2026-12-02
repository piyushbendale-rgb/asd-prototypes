import { AppThunk } from '@/store';
import { AxiosError } from '@/services/api/http/types';
import { setShouldCreate } from '@/store/personalization-settings/slice';
import { GeneratorSettings } from '@/models/PersonalizationSettingsGeneratorSettings';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { initialSettings } from '@/store/personalization-settings-global-exclusions/slice';
import { FormAction, setFormState, setGeneratorSettings } from '@/store/personalization-settings-generator-settings/slice';
import { createGeneratorSettingsSettings, getGeneratorSettingsSettings, updateGeneratorSettingsSettings } from '@/services/api/personalization-settings-generator-settings';

export const getGeneratorSettingsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, personalizationSettingsGeneratorSettingsState: { fieldMasking } } = getState();
        try {
            const response = await getGeneratorSettingsSettings(siteId, fieldMasking.read);
            if (response.status === 200) {
                dispatch(setShouldCreate(false));
                dispatch(setGeneratorSettings(response.data.generatorSettings ?? initialSettings.generatorSettings));
            }
        } catch (err) {
            if ((err as AxiosError).response?.status === 404) {
                dispatch(setShouldCreate(true));
                dispatch(setGeneratorSettings(initialSettings.generatorSettings));
            } else {
                dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
            }
        }
    };

export const createOrUpdateGeneratorSettingsAction = (generatorSettings: GeneratorSettings): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            translationState: { translations },
            personalizationRulesSettingsState: { shouldCreate },
            personalizationSettingsGeneratorSettingsState: { fieldMasking }
        } = getState();

        // TODO(temp): bridge for the shared personalizationSettings document — see
        // personalization-settings-boost-rules/action.ts for the full explanation. Drop this
        // once each resource fetches on its own route/mount. Unlike that resource, `generatorSettings`
        // is always backfilled with defaults on GET 404 (see getGeneratorSettingsAction), so it's never
        // null here — `shouldCreate` alone has to decide, or a fresh site could never create its settings.
        const isCreate = shouldCreate;

        try {
            const response = isCreate
                ? await createGeneratorSettingsSettings(siteId, { generatorSettings })
                : await updateGeneratorSettingsSettings(siteId, { generatorSettings }, fieldMasking.update);

            if (response.status === 200) {
                dispatch(setShouldCreate(false));
                dispatch(setGeneratorSettings(response.data.generatorSettings));
                dispatch(handleSuccessAction({ messages: [translations.personalizationSettings!.settingsUpdatedSnackbarSuccessLabel] }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const setFormAction = (formAction: FormAction): AppThunk =>
    dispatch => dispatch(setFormState(formAction));
