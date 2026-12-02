import { AppThunk } from '@/store';
import { sortByKey } from '@/utils/array';
import { parseCSV } from '@/utils/fileUpload';
import { AxiosError } from '@/services/api/http/types';
import { CSVImportModesTypes } from '@/enums/csv-import-modes-types';
import { setShouldCreate } from '@/store/personalization-settings/slice';
import { PersonalizationCategories } from '@/models/PersonalizationCategories';
import { CategoryRule, CategoryRules } from '@/models/PersonalizationSettingsCategoryRules';
import { handleErrorAction, handleSuccessAction, ProcessedError } from '@/store/responseHandling/action';
import { createCategoryRulesSettings, getCategoryRulesSettings, updateCategoryRulesSettings } from '@/services/api/personalization-settings-category-rules';
import { FormAction, setCategoryRules, setCurrentSelectedRule, setFormState, setTableState, setUploadState, UploadFormAction } from '@/store/personalization-settings-category-rules/slice';

export const getCategoryRulesAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, personalizationSettingsCategoryRulesState: { fieldMasking } } = getState();
        try {
            const response = await getCategoryRulesSettings(siteId, fieldMasking.read);
            if (response.status === 200) {
                dispatch(setShouldCreate(false));
                dispatch(setCategoryRules(response.data.categoryRules ?? null));
            }
        } catch (err) {
            if ((err as AxiosError).response?.status === 404) {
                dispatch(setShouldCreate(true));
            } else {
                dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
            }
        }
    };

export const createOrUpdateCategoryRulesAction = (categoryRules: CategoryRules, activeId?: string | number): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            translationState: { translations },
            personalizationRulesSettingsState: { shouldCreate },
            personalizationSettingsCategoryRulesState: { fieldMasking, categoryRules: currentCategoryRules }
        } = getState();
        // TODO(temp): bridge for the shared personalizationSettings document — see
        // personalization-settings-boost-rules/action.ts for the full explanation. Drop the
        // `&& shouldCreate` check once each resource fetches on its own route/mount.
        const isCreate = currentCategoryRules === null && shouldCreate;
        try {
            const response = isCreate
                ? await createCategoryRulesSettings(siteId, { categoryRules })
                : await updateCategoryRulesSettings(siteId, { categoryRules }, fieldMasking.update);
            if (response.status === 200) {
                dispatch(setShouldCreate(false));
                dispatch(setCategoryRules(response.data.categoryRules));
                dispatch(setCategoryRulesTableStateAction(activeId ?? null, null, null));
                dispatch(handleSuccessAction({ messages: [translations.personalizationSettings!.settingsUpdatedSnackbarSuccessLabel] }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const setCategoryRulesFormAction = (formAction: FormAction): AppThunk =>
    dispatch => dispatch(setFormState(formAction));

export const setCurrentCategoryRuleAction = (seed: string): AppThunk =>
    dispatch => dispatch(setCurrentSelectedRule(seed));

export const setCategoryRulesTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean; id: string }> | null
): AppThunk =>
    dispatch => dispatch(setTableState({ activeId, pagination, sorting }));

export const setCategoryRulesUploadAction = (uploadAction: UploadFormAction): AppThunk =>
    dispatch => dispatch(setUploadState(uploadAction));

export const removeCategoryRuleAction = (seed: string): AppThunk =>
    async (dispatch, getState) => {
        const { personalizationSettingsCategoryRulesState: { categoryRules } } = getState();
        if (!categoryRules) return;
        try {
            await dispatch(createOrUpdateCategoryRulesAction({
                ...categoryRules,
                rules: categoryRules.rules.filter(rule => rule.seed !== seed)
            }, -1));
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const importCategoryRulesAction = (csvFile: File, importMode: CSVImportModesTypes = CSVImportModesTypes.APPEND): AppThunk<Promise<boolean>> =>
    async (dispatch, getState) => {
        const { personalizationSettingsCategoryRulesState: { categoryRules } } = getState();
        try {
            const csvContents = await parseCSV(csvFile) as Array<{ [key: string]: string }>;
            const seedIds = new Set<string>();
            const csvRules: CategoryRule[] = [];

            csvContents.forEach(row => {
                const seed = row['SeedCategoryID'] || '';

                if (seedIds.has(seed)) return;
                seedIds.add(seed);

                let totalMin = 0;
                const boosted = row['FeaturedIDs']
                    ?.split(',')
                    .map(item => item.trim())
                    .filter(Boolean)
                    .map(item => item.split('|'))
                    .map(([id, minStr, maxStr]) => {
                        let min = Math.min(10, Math.max(0, minStr ? +minStr.trim() : 1));
                        let max = Math.min(10, Math.max(1, maxStr ? +maxStr.trim() : 1));
                        if (min > max) max = min;
                        totalMin += min;
                        if (totalMin > 20) min = 0;
                        return { id: id.trim(), min, max };
                    }) ?? [];
                const blocked = row['BlockedIDs']?.split(',').map(id => id.trim()).filter(Boolean) ?? [];

                csvRules.push({ seed, boosted, blocked });
            });

            // REPLACE: the file becomes the whole list.
            // APPEND: saved rules stay, minus any seed the file re-defines.
            const existingRules = importMode === CSVImportModesTypes.REPLACE
                ? []
                : (categoryRules?.rules ?? []).filter(rule => !seedIds.has(rule.seed));
            const finalRules = [...existingRules, ...csvRules];

            if (finalRules.length > 3500) return false;

            await dispatch(createOrUpdateCategoryRulesAction({ version: 2, rules: finalRules }));

            return true;
        } catch (err) {
            // createOrUpdate… already wrapped API failures as a ProcessedError; unwrap it so the
            // snackbar and the network check see the original error and its prepared message.
            const { error = err as Error, errorStringSet } = err as Partial<ProcessedError>;
            dispatch(handleErrorAction({
                error,
                messages: errorStringSet,
                ...((error as AxiosError).code !== 'ERR_NETWORK' ? { showSnackbar: true } : {}),
                throwError: true
            }));
            return false;
        }
    };

export const computeCategoryOptions = (
    categories: PersonalizationCategories[] | null | undefined,
    categoryRules: CategoryRules | null
) => {
    const categoryLookupOptions = categories?.map(category => ({
        label: category.name,
        id: category.categoryId
    })) ?? [];

    const categoryRuleIds = [
        ...new Set(
            categoryRules?.rules
                ?.flatMap(rule => [
                    rule.seed,
                    ...(rule.boosted ?? []).map(boost => boost.id),
                    ...(rule.blocked ?? [])
                ])
                .filter(Boolean) ?? []
        )
    ];

    const lookupIds = new Set(categoryLookupOptions.map(c => c.id));

    return sortByKey([
        ...categoryLookupOptions,
        ...categoryRuleIds
            .filter(id => !lookupIds.has(id))
            .map(id => ({ label: id, id }))
    ], 'label');
};
