import { AppThunk } from '@/store';
import { parseCSV } from '@/utils/fileUpload';
import { AxiosError } from '@/services/api/http/types';
import { CSVImportModesTypes } from '@/enums/csv-import-modes-types';
import { BrandLookupResult } from '@/models/PersonalizationBrandLookup';
import { setShouldCreate } from '@/store/personalization-settings/slice';
import { BrandRule, BrandRules } from '@/models/PersonalizationSettingsBrandRules';
import { handleErrorAction, handleSuccessAction, ProcessedError } from '@/store/responseHandling/action';
import { createBrandRulesSettings, getBrandRulesSettings, updateBrandRulesSettings } from '@/services/api/personalization-settings-brand-rules';
import { FormAction, UploadFormAction, setBlockedBrandsFormState, setBlockedBrandsTableState, setBlockedBrandsUploadState, setBoostedBrandsFormState, setBoostedBrandsTableState, setBoostedBrandsUploadState, setBrandRules, setCurrentBlockedBrand, setCurrentBoostedBrand } from '@/store/personalization-settings-brand-rules/slice';

export const getBrandRulesAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, personalizationSettingsBrandRulesState: { fieldMasking } } = getState();
        try {
            const response = await getBrandRulesSettings(siteId, fieldMasking.read);
            if (response.status === 200) {
                dispatch(setShouldCreate(false));
                dispatch(setBrandRules(response.data.brandRules ?? null));
            }
        } catch (err) {
            if ((err as AxiosError).response?.status === 404) {
                dispatch(setShouldCreate(true));
            } else {
                dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
            }
        }
    };

export const createOrUpdateBrandRulesAction = (
    brandRules: BrandRules,
    { blockedActiveId, boostedActiveId }: {
        blockedActiveId?: string | number;
        boostedActiveId?: string | number;
    } = {}
): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            translationState: { translations },
            personalizationRulesSettingsState: { shouldCreate },
            personalizationSettingsBrandRulesState: { fieldMasking, brandRules: currentBrandRules }
        } = getState();
        // TODO(temp): bridge for the shared personalizationSettings document — see
        // personalization-settings-boost-rules/action.ts for the full explanation. Drop the
        // `&& shouldCreate` check once each resource fetches on its own route/mount.
        const isCreate = currentBrandRules === null && shouldCreate;
        try {
            const response = isCreate
                ? await createBrandRulesSettings(siteId, { brandRules })
                : await updateBrandRulesSettings(siteId, { brandRules }, fieldMasking.update);
            if (response.status === 200) {
                dispatch(setShouldCreate(false));
                dispatch(setBrandRules(response.data.brandRules));
                dispatch(setBlockedBrandsTableStateAction(blockedActiveId ?? null, null, null));
                dispatch(setBoostedBrandsTableStateAction(boostedActiveId ?? null, null, null));
                dispatch(handleSuccessAction({ messages: [translations.personalizationSettings!.settingsUpdatedSnackbarSuccessLabel] }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const setBlockedBrandsFormAction = (formAction: FormAction): AppThunk =>
    dispatch => dispatch(setBlockedBrandsFormState(formAction));

export const setBoostedBrandsFormAction = (formAction: FormAction): AppThunk =>
    dispatch => dispatch(setBoostedBrandsFormState(formAction));

export const setBlockedBrandsUploadAction = (uploadAction: UploadFormAction): AppThunk =>
    dispatch => dispatch(setBlockedBrandsUploadState(uploadAction));

export const setBoostedBrandsUploadAction = (uploadAction: UploadFormAction): AppThunk =>
    dispatch => dispatch(setBoostedBrandsUploadState(uploadAction));

export const setCurrentBlockedBrandAction = (seed: string): AppThunk =>
    dispatch => dispatch(setCurrentBlockedBrand(seed));

export const setCurrentBoostedBrandAction = (seed: string): AppThunk =>
    dispatch => dispatch(setCurrentBoostedBrand(seed));

export const setBlockedBrandsTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean; id: string }> | null
): AppThunk =>
    dispatch => dispatch(setBlockedBrandsTableState({ activeId, pagination, sorting }));

export const setBoostedBrandsTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean; id: string }> | null
): AppThunk =>
    dispatch => dispatch(setBoostedBrandsTableState({ activeId, pagination, sorting }));

export const removeBlockedBrandAction = (seed: string): AppThunk =>
    async (dispatch, getState) => {
        const { personalizationSettingsBrandRulesState: { brandRules } } = getState();
        if (!brandRules) return;
        await dispatch(createOrUpdateBrandRulesAction({
            ...brandRules,
            rules: brandRules.rules
                .map(rule => rule.seed === seed ? { ...rule, blocked: [] } : rule)
                .filter(rule => rule.blocked.length > 0 || rule.boosted.length > 0)
        }, { blockedActiveId: -1 }));
    };

export const removeBoostedBrandAction = (seed: string): AppThunk =>
    async (dispatch, getState) => {
        const { personalizationSettingsBrandRulesState: { brandRules } } = getState();
        if (!brandRules) return;
        await dispatch(createOrUpdateBrandRulesAction({
            ...brandRules,
            rules: brandRules.rules
                .map(rule => rule.seed === seed ? { ...rule, boosted: [] } : rule)
                .filter(rule => rule.blocked.length > 0 || rule.boosted.length > 0)
        }, { boostedActiveId: -1 }));
    };

export const importBoostedBrandRulesAction = (csvFile: File, importMode: CSVImportModesTypes = CSVImportModesTypes.APPEND): AppThunk<Promise<boolean>> =>
    async (dispatch, getState) => {
        const { personalizationSettingsBrandRulesState: { brandRules } } = getState();
        try {
            const csvContents = await parseCSV(csvFile) as Array<{ [key: string]: string }>;
            const seedIds = new Set<string>();
            const csvRules: BrandRule[] = [];

            csvContents.forEach(row => {
                const seed = row['SeedBrandID'] || '';

                if (seedIds.has(seed)) return;
                seedIds.add(seed);

                let totalMin = 0;
                const boosted = row['FeaturedIDs']
                    ? row['FeaturedIDs'].split(',')
                        .map(item => item.trim())
                        .filter(item => item !== '')
                        .map(value => value.split('|'))
                        .map(([id, minStr, maxStr]) => {
                            let min = Math.min(10, Math.max(0, minStr ? +minStr.trim() : 1));
                            let max = Math.min(10, Math.max(1, maxStr ? +maxStr.trim() : 1));
                            if (min > max) max = min;
                            totalMin += min;
                            if (totalMin > 20) min = 0;
                            return { id: id.trim(), min, max };
                        })
                    : [];
                csvRules.push({ seed, boosted, blocked: [] });
            });

            // REPLACE: only the file's rows stay boosted, so clear every saved boosted list first.
            // APPEND: saved boosts stay as they are.
            const savedRules = brandRules?.rules.map(rule => (
                importMode === CSVImportModesTypes.REPLACE ? { ...rule, boosted: [] } : rule
            )) ?? [];

            // Saved rules the file re-defines are dropped here and re-added from the file below,
            // carrying over their blocked list so the Blocked Brands tab's data isn't lost.
            // Rules REPLACE left with no boosted or blocked brands are dropped so they don't count toward the limit.
            const existingRules = savedRules.filter(rule => !seedIds.has(rule.seed) && (rule.blocked.length > 0 || rule.boosted.length > 0));
            const finalRules = [
                ...existingRules,
                ...csvRules.map(rule => ({
                    ...rule,
                    blocked: savedRules.find(saved => saved.seed === rule.seed)?.blocked ?? []
                }))
            ];

            if (finalRules.length > 3500) return false;

            await dispatch(createOrUpdateBrandRulesAction({ ...(brandRules ?? { version: 2, rules: [] }), rules: finalRules }));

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

export const importBlockedBrandRulesAction = (csvFile: File, importMode: CSVImportModesTypes = CSVImportModesTypes.APPEND): AppThunk<Promise<boolean>> =>
    async (dispatch, getState) => {
        const { personalizationSettingsBrandRulesState: { brandRules } } = getState();
        try {
            const csvContents = await parseCSV(csvFile) as Array<{ [key: string]: string }>;
            const seedIds = new Set<string>();
            const csvRules: BrandRule[] = [];
            // The seedIds Set contains SeedProductIDs processed from the CSV to filter out duplicates.
            // Since a SeedProductID must be unique, only the first occurrence is considered valid.
            csvContents.forEach(row => {
                const seed = row['SeedBrandID'] || '';

                if (seedIds.has(seed)) return;
                seedIds.add(seed);

                const blocked = row['BlockedIDs']
                    ? row['BlockedIDs'].split(',').map(item => item.trim()).filter(item => item !== '')
                    : [];
                csvRules.push({ seed, blocked, boosted: [] });
            });

            // REPLACE: only the file's rows stay blocked, so clear every saved blocked list first.
            // APPEND: saved blocks stay as they are.
            const savedRules = brandRules?.rules.map(rule => (
                importMode === CSVImportModesTypes.REPLACE ? { ...rule, blocked: [] } : rule
            )) ?? [];

            // Rules REPLACE left with no boosted or blocked brands are dropped so they don't count toward the limit.
            const existingRules = savedRules.filter(rule => !seedIds.has(rule.seed) && (rule.blocked.length > 0 || rule.boosted.length > 0));
            const finalRules = [
                ...existingRules,
                ...csvRules.map(rule => ({
                    ...rule,
                    boosted: savedRules.find(saved => saved.seed === rule.seed)?.boosted ?? []
                }))
            ];

            if (finalRules.length > 3500) return false;

            await dispatch(createOrUpdateBrandRulesAction({ ...(brandRules ?? { version: 2, rules: [] }), rules: finalRules }));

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

export const computeBrandOptions = (
    brandLookupResults: BrandLookupResult[] | null | undefined,
    brandRules: BrandRules | null,
    kind: 'blocked' | 'boosted'
) => {
    const brandLookupResultNames = brandLookupResults?.map(brand => brand.name) ?? [];

    const ruleBrandIds = brandRules?.rules
        ?.flatMap(rule => kind === 'blocked'
            ? [rule.seed, ...(rule.blocked ?? [])]
            : [rule.seed, ...(rule.boosted ?? []).map(boost => boost.id)])
        .filter(Boolean) ?? [];

    return [...new Set([...brandLookupResultNames, ...ruleBrandIds])]
        .map(name => ({ label: name, id: name }))
        .sort((a, b) => a.label.localeCompare(b.label));
};
