import { AppThunk } from '@/store';
import { AxiosError } from '@/services/api/http/types';
import { BoostRules } from '@/models/PersonalizationSettingsBoostRules';
import { setShouldCreate } from '@/store/personalization-settings/slice';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { createBoostRulesSettings, getBoostRulesSettings, updateBoostRulesSettings } from '@/services/api/personalization-settings-boost-rules';
import { FormAction, setBoostRules, setCurrentSelectedRule, setEditingRule, setFormState, setIsLoading, setTableState, toggleShowEditorOpenError } from '@/store/personalization-settings-boost-rules/slice';

export const toggleIsLoadingAction = (isLoading: boolean): AppThunk =>
    dispatch => dispatch(setIsLoading(isLoading));

export const setFormAction = (formAction: FormAction): AppThunk =>
    dispatch => dispatch(setFormState(formAction));

export const setEditingRuleAction = (ruleId: string): AppThunk =>
    dispatch => dispatch(setEditingRule(ruleId));

export const toggleShowEditorOpenErrorAction = (show: boolean): AppThunk =>
    dispatch => dispatch(toggleShowEditorOpenError(show));

export const getBoostRulesAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, personalizationSettingsBoostRulesState: { fieldMasking } } = getState();
        try {
            const response = await getBoostRulesSettings(siteId, fieldMasking.read);
            if (response.status === 200) {
                dispatch(setShouldCreate(false));
                dispatch(setBoostRules(response.data.boostRules ?? null));
            }
        } catch (err) {
            if ((err as AxiosError).response?.status === 404) {
                dispatch(setShouldCreate(true));
            } else {
                dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
            }
        }
    };

export const createOrUpdateBoostRulesAction = (boostRules: BoostRules, activeId?: string | number): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            translationState: { translations },
            personalizationRulesSettingsState: { shouldCreate },
            personalizationSettingsBoostRulesState: { fieldMasking, boostRules: currentBoostRules }
        } = getState();

        // TODO(temp): all 9 personalization-settings resources share one backend document.
        // Once it exists, the backend backfills every field (including boostRules) with an
        // empty default, so a tab whose local state is still null only because it was fetched
        // before some OTHER tab created the document must still PATCH, not POST. `shouldCreate`
        // is the shared, document-level source of truth for that. Drop the `&& shouldCreate`
        // check once every resource fetches on its own route/mount instead of once at startup,
        // so a resource's local null state can never go stale like this.
        const isCreate = currentBoostRules === null && shouldCreate;

        try {
            const response = isCreate
                ? await createBoostRulesSettings(siteId, { boostRules })
                : await updateBoostRulesSettings(siteId, { boostRules }, fieldMasking.update);

            if (response.status === 200) {
                dispatch(setShouldCreate(false));
                dispatch(setBoostRules(response.data.boostRules));
                dispatch(setTableStateAction(activeId ?? null, null, null));
                dispatch(handleSuccessAction({ messages: [translations.personalizationSettings!.settingsUpdatedSnackbarSuccessLabel] }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const setCurrentBoostRuleAction = (seedProduct: string): AppThunk =>
    (dispatch, getState) => {
        const { personalizationSettingsBoostRulesState: { boostRules } } = getState();
        const existingRule = boostRules?.rules.find((rule) => rule.name === seedProduct);
        if (existingRule) dispatch(setCurrentSelectedRule(existingRule));
    };

export const setTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number; } | null,
    sorting: Array<{ desc: boolean; id: string; }> | null): AppThunk =>
    async (dispatch: any) =>
        await dispatch(setTableState({ activeId, pagination, sorting }));

export const removeBoostRuleAction = (ruleName: string): AppThunk =>
    async (dispatch, getState) => {
        const { personalizationSettingsBoostRulesState: { boostRules } } = getState();
        if (!boostRules) return;

        const payload: BoostRules = {
            ...boostRules,
            rules: boostRules.rules.filter(rule => rule.name !== ruleName)
        };

        await dispatch(createOrUpdateBoostRulesAction(payload, -1));
    };
