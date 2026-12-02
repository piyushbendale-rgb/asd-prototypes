import { AppThunk } from '@/store';
import { AxiosError } from '@/services/api/http/types';
import { setShouldCreate } from '@/store/personalization-settings/slice';
import { AdvancedRule, BasicRule } from '@/models/PersonalizationSettings';
import { publishGlobalExclusionUpdatedAction } from '@/store/boost-admin/action';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { ExclusionRule, GlobalExclusions } from '@/models/PersonalizationSettingsGlobalExclusions';
import { createGlobalExclusionsSettings, getGlobalExclusionsSettings, updateGlobalExclusionsSettings } from '@/services/api/personalization-settings-global-exclusions';
import { FormAction, setCurrentSelectedInactiveRule, setCurrentSelectedRule, setEditingRule, setFormState, setGlobalExclusions, setInactiveRulesFormState, setInactiveRulesTableState, setIsLoading, setTableState, setWarnWords, toggleShowEditorOpenError } from '@/store/personalization-settings-global-exclusions/slice';

const WARNING_FIELD_NAMES = ['sale', 'outlet', 'clearance'];

export const lookForWarnWords = (rule: BasicRule, words: { [key: string]: string[] }) => {
    const warnText = WARNING_FIELD_NAMES.find(w => rule.field.toLowerCase().includes(w));

    if (warnText) {
        if (!words[warnText]) {
            words[warnText] = [];
        }

        words[warnText].push([rule.field, rule.operator ? rule.operator : '', rule.operand?.join('/')].join(' '));
    }
};

export const lookForWarnWordsInAdvanced = (rule: BasicRule | AdvancedRule, words: { [key: string]: string[] }) => {
    rule.ruleType === 'basic'
        ? lookForWarnWords((rule as BasicRule), words)
        : (rule as AdvancedRule).sets.map(r => lookForWarnWordsInAdvanced((r as ExclusionRule), words));
};

export const toggleIsLoadingAction = (isLoading: boolean): AppThunk =>
    dispatch => dispatch(setIsLoading(isLoading));

export const setFormAction = (formAction: FormAction): AppThunk =>
    dispatch => dispatch(setFormState(formAction));

export const setInactiveRulesFormAction = (formAction: FormAction): AppThunk =>
    dispatch => dispatch(setInactiveRulesFormState(formAction));

export const setEditingRuleAction = (ruleId: string): AppThunk =>
    dispatch => dispatch(setEditingRule(ruleId));

export const toggleShowEditorOpenErrorAction = (show: boolean): AppThunk =>
    dispatch => dispatch(toggleShowEditorOpenError(show));

export const getExcludedRulesAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, personalizationSettingsGlobalExclusionsState: { fieldMasking } } = getState();
        try {
            const response = await getGlobalExclusionsSettings(siteId, fieldMasking.read);
            if (response.status === 200) {
                dispatch(setShouldCreate(false));
                dispatch(setGlobalExclusions(response.data.globalExclusions ?? null));
                const warnWords: { [key: string]: string[] } = {};
                response.data.globalExclusions?.exclusionRules.forEach((rule) => {
                    if (rule.ruleType === 'basic') {
                        lookForWarnWords(rule as BasicRule, warnWords);
                    } else {
                        (rule as AdvancedRule).sets?.map((set) =>
                            lookForWarnWordsInAdvanced(set, warnWords)
                        );
                    }
                });

                dispatch(setWarnWords(warnWords));
            }
        } catch (err) {
            if ((err as AxiosError).response?.status === 404) {
                dispatch(setShouldCreate(true));
            } else {
                dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
            }
        }
    };

export const updateExcludedRulesAction = (
    globalExclusions: GlobalExclusions,
    { isGlobalExclusion = false, activeId, inactiveActiveId }: {
        isGlobalExclusion?: boolean;
        activeId?: string | number;
        inactiveActiveId?: string | number;
    } = {}
): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            translationState: { translations },
            personalizationRulesSettingsState: { shouldCreate },
            personalizationSettingsGlobalExclusionsState: { fieldMasking, globalExclusions: currentGlobalExclusions }
        } = getState();
        // TODO(temp): bridge for the shared personalizationSettings document — see
        // personalization-settings-boost-rules/action.ts for the full explanation. Drop the
        // `&& shouldCreate` check once each resource fetches on its own route/mount.
        const isCreate = currentGlobalExclusions === null && shouldCreate;
        try {
            const response = isCreate
                ? await createGlobalExclusionsSettings(siteId, { globalExclusions })
                : await updateGlobalExclusionsSettings(siteId, { globalExclusions }, fieldMasking.update);
            if (response.status === 200) {
                dispatch(setShouldCreate(false));
                dispatch(setGlobalExclusions(response.data.globalExclusions));
                dispatch(setTableStateAction(activeId ?? null, null, null));
                dispatch(setInactiveRulesTableStateAction(inactiveActiveId ?? null, null, null));
                const warnWords: { [key: string]: string[] } = {};
                response.data.globalExclusions.exclusionRules.forEach((rule) => {
                    if (rule.ruleType === 'basic') {
                        lookForWarnWords(rule as BasicRule, warnWords);
                    } else {
                        (rule as AdvancedRule).sets?.map((set) =>
                            lookForWarnWordsInAdvanced(set, warnWords)
                        );
                    }
                });
                dispatch(setWarnWords(warnWords));
                if (isGlobalExclusion) await dispatch(publishGlobalExclusionUpdatedAction());
                dispatch(handleSuccessAction({ messages: [translations.personalizationSettings!.settingsUpdatedSnackbarSuccessLabel] }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const setCurrentExcludedRuleAction = (ruleName: string): AppThunk =>
    dispatch => dispatch(setCurrentSelectedRule(ruleName));

export const setTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean; id: string }> | null
): AppThunk =>
    dispatch => dispatch(setTableState({ activeId, pagination, sorting }));

export const setInactiveRulesTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean; id: string }> | null
): AppThunk =>
    dispatch => dispatch(setInactiveRulesTableState({ activeId, pagination, sorting }));

export const setCurrentInactiveRuleAction = (ruleName: string): AppThunk =>
    dispatch => dispatch(setCurrentSelectedInactiveRule(ruleName));

export const removeExcludedRuleAction = (ruleName: string): AppThunk =>
    async (dispatch, getState) => {
        const { personalizationSettingsGlobalExclusionsState: { globalExclusions } } = getState();
        if (!globalExclusions) return;
        await dispatch(updateExcludedRulesAction({
            ...globalExclusions,
            exclusionRules: globalExclusions.exclusionRules.filter(rule => rule.name !== ruleName)
        }, { isGlobalExclusion: true, activeId: -1 }));
    };

export const updateInactiveRulesAction = updateExcludedRulesAction;

export const removeInactiveRuleAction = (ruleName: string): AppThunk =>
    async (dispatch, getState) => {
        const { personalizationSettingsGlobalExclusionsState: { globalExclusions } } = getState();
        if (!globalExclusions) return;
        await dispatch(updateInactiveRulesAction({
            ...globalExclusions,
            inactiveRules: globalExclusions.inactiveRules.filter(rule => rule.name !== ruleName)
        }, { inactiveActiveId: -1 }));
    };
