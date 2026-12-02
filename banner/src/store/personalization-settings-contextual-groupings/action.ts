import { AppThunk } from '@/store';
import { AxiosError } from '@/services/api/http/types';
import { getFieldStatsAction } from '@/store/fields/action';
import { setShouldCreate } from '@/store/personalization-settings/slice';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { ContextualGroups, SimpleContextGroupRule } from '@/models/PersonalizationSettingsContextualGroupings';
import { createContextualGroupingsSettings, getContextualGroupingsSettings, updateContextualGroupingsSettings } from '@/services/api/personalization-settings-contextual-groupings';
import { FormAction, initialSettings, setContextualGroupsCreated, setContextualGroupings, setCurrentSelectedContextualGroup, setEditingRule, setFormState, setIsLoadingState, toggleShowEditorOpenError } from '@/store/personalization-settings-contextual-groupings/slice';

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const setEditingRuleAction = (ruleId: string): AppThunk =>
    dispatch => dispatch(setEditingRule(ruleId));

export const toggleShowEditorOpenErrorAction = (show: boolean): AppThunk =>
    dispatch => dispatch(toggleShowEditorOpenError(show));

export const getContextualGroupsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, personalizationSettingsContextualGroupingsState: { fieldMasking } } = getState();
        try {
            const response = await getContextualGroupingsSettings(siteId, fieldMasking.read);
            if (response.status === 200) {
                dispatch(setShouldCreate(false));
                const contextualGroupings = response.data.contextualGroupings ?? initialSettings.contextualGroupings;
                dispatch(setContextualGroupings(contextualGroupings));
                dispatch(setContextualGroupsCreated(await dispatch(getContextualGroupsCombinations(contextualGroupings))));
            }
        } catch (err) {
            if ((err as AxiosError).response?.status === 404) {
                dispatch(setShouldCreate(true));
                dispatch(setContextualGroupings(initialSettings.contextualGroupings));
            } else {
                dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
            }
        }
    };

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };

export const setCurrentSelectedGlobalContextualGroupAction = (contextualGrouping: string): AppThunk =>
    (dispatch: any) =>
        dispatch(setCurrentSelectedContextualGroup(contextualGrouping));


const generateCombinations = (arrays: string[][]) => {
    const result: string[] = [];
    for (const array of arrays) {
        result.push(...array);
    }
    const combine = (prefix: string[], start: number) => {
        if (prefix.length > 1) {
            result.push(prefix.join(' + '));
        }
        for (let i = start; i < arrays.length; i++) {
            for (const item of arrays[i]) {
                combine([...prefix, item], i + 1);
            }
        }
    };
    combine([], 0);
    return result;
};

const getContextualGroupsCombinations = (contextualGroupings: ContextualGroups): AppThunk<Promise<string[]>> =>
    async (dispatch, getState) => {
        let { fieldsState: { fieldStats: stats } } = getState();
        let groupsCreated: string[] = [];
        for (const group of contextualGroupings.ruleGroups) {
            const combinationsFor: string[][] = [];
            for (const rule of group) {
                if (rule.type === 'multi') {
                    const field = (rule as SimpleContextGroupRule).field;
                    if (field) {
                        if (!stats[field]) {
                            await dispatch(getFieldStatsAction(field));
                            stats = getState().fieldsState.fieldStats;
                        }
                        if (stats[field]) {
                            combinationsFor.push(stats[field].map(s => s.value));
                        }
                    }
                } else {
                    combinationsFor.push([rule.name]);
                }
            }
            groupsCreated = groupsCreated.concat(generateCombinations(combinationsFor));
        }
        return groupsCreated;
    };


export const createOrUpdateContextualGroupingsAction = (contextualGroupings: ContextualGroups): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            translationState: { translations },
            personalizationRulesSettingsState: { shouldCreate },
            personalizationSettingsContextualGroupingsState: { fieldMasking }
        } = getState();

        // TODO(temp): bridge for the shared personalizationSettings document — see
        // personalization-settings-boost-rules/action.ts for the full explanation. Drop this
        // once each resource fetches on its own route/mount. Unlike that resource, `contextualGroupings`
        // is always backfilled with defaults on GET 404 (see getContextualGroupsAction), so it's never
        // null here — `shouldCreate` alone has to decide, or a fresh site could never create its first group.
        const isCreate = shouldCreate;

        try {
            const response = isCreate
                ? await createContextualGroupingsSettings(siteId, { contextualGroupings })
                : await updateContextualGroupingsSettings(siteId, { contextualGroupings }, fieldMasking.update);

            if (response.status === 200) {
                dispatch(setShouldCreate(false));
                const updatedContextualGroupings = response.data.contextualGroupings;
                dispatch(setContextualGroupings(updatedContextualGroupings));
                dispatch(setContextualGroupsCreated(await dispatch(getContextualGroupsCombinations(updatedContextualGroupings))));
                dispatch(handleSuccessAction({ messages: [translations.personalizationSettings!.settingsUpdatedSnackbarSuccessLabel] }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };
