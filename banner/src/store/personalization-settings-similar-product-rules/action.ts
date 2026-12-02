import { AppThunk } from '@/store';
import { parseCSV } from '@/utils/fileUpload';
import { AxiosError } from '@/services/api/http/types';
import { ProductSearchResultList } from '@/models/SearchProducts';
import { getWindowItem, setWindowItem } from '@/store/windowStore';
import { setProductLookupResults } from '@/store/boost-admin/slice';
import { CSVImportModesTypes } from '@/enums/csv-import-modes-types';
import { setShouldCreate } from '@/store/personalization-settings/slice';
import { ProductRule, ProductRuleBuckets } from '@/models/PersonalizationSettings';
import { PersonalizationProductLookup } from '@/models/PersonalizationProductLookup';
import { getPersonalizationSettingsProductDetails } from '@/services/api/boost-admin';
import { SimilarProductRules } from '@/models/PersonalizationSettingsSimilarProductRules';
import { handleErrorAction, handleSuccessAction, ProcessedError } from '@/store/responseHandling/action';
import { FormAction, setCurrentSelectedRule, setFormState, setSimilarProductRules, setTableState, setUploadState, setUpsellFilterEnabled, UploadFormAction } from '@/store/personalization-settings-similar-product-rules/slice';
import { createSimilarProductRulesSettings, createUpsellFilterSettings, getSimilarProductRulesSettings, updateSimilarProductRulesSettings, updateUpsellFilterSettings } from '@/services/api/personalization-settings-similar-product-rules';

const filterRulesByProductState = (
    rules: ProductRule[] | undefined,
    productLookupResults: Record<string, PersonalizationProductLookup>,
    state: 'isInactive' | 'isExcluded'
) => (rules ?? []).filter(rule => (
    productLookupResults[rule.seed]?.[state] ||
    rule.blocked.some(id => productLookupResults[id]?.[state]) ||
    rule.boosted.some(id => productLookupResults[id]?.[state])
));

const computeProductRuleBuckets = (
    rules: ProductRule[] | undefined,
    productLookupResults: Record<string, PersonalizationProductLookup>
): ProductRuleBuckets => {
    const all = rules ?? [];
    return {
        all,
        active: all.filter(rule => !productLookupResults[rule.seed]?.isExcluded && !productLookupResults[rule.seed]?.isInactive),
        inactive: filterRulesByProductState(all, productLookupResults, 'isInactive'),
        excluded: filterRulesByProductState(all, productLookupResults, 'isExcluded')
    };
};

export const syncSimilarProductRuleBucketsAction = (): AppThunk =>
    (_dispatch, getState) => {
        const { personalizationSettingsSimilarProductRulesState: { similarProductRules } } = getState();
        const productLookupResults = getWindowItem('personalizationProductLookupResults') ?? {};

        setWindowItem('personalizationSimilarRuleBuckets',
            computeProductRuleBuckets(similarProductRules?.rules, productLookupResults));
    };

export const getSimilarProductRulesAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, personalizationSettingsSimilarProductRulesState: { fieldMasking } } = getState();
        try {
            const response = await getSimilarProductRulesSettings(siteId, fieldMasking.read);
            if (response.status === 200) {
                dispatch(setShouldCreate(false));
                dispatch(setSimilarProductRules(response.data.similarProductRules));
                dispatch(setUpsellFilterEnabled(response.data.upsellFilterEnabled));
                await dispatch(getProductDetailsFromIdsOrSKus(response.data.similarProductRules));
                dispatch(syncSimilarProductRuleBucketsAction());
            }
        } catch (err) {
            if ((err as AxiosError).response?.status === 404) {
                dispatch(setShouldCreate(true));
            } else {
                dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
            }
        }
    };

export const createOrUpdateSimilarProductRulesAction = (similarProductRules: SimilarProductRules): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            translationState: { translations },
            personalizationRulesSettingsState: { shouldCreate },
            personalizationSettingsSimilarProductRulesState: { fieldMasking, similarProductRules: currentSimilarProductRules }
        } = getState();
        // TODO(temp): bridge for the shared personalizationSettings document — see
        // personalization-settings-boost-rules/action.ts for the full explanation. Drop the
        // `&& shouldCreate` check once each resource fetches on its own route/mount.
        const isCreate = currentSimilarProductRules === null && shouldCreate;
        try {
            const response = isCreate
                ? await createSimilarProductRulesSettings(siteId, { similarProductRules })
                : await updateSimilarProductRulesSettings(siteId, { similarProductRules }, fieldMasking.update.similarProductRules);
            if (response.status === 200) {
                dispatch(setShouldCreate(false));
                dispatch(setSimilarProductRules(response.data.similarProductRules!));
                dispatch(syncSimilarProductRuleBucketsAction());
                dispatch(handleSuccessAction({ messages: [translations.personalizationSettings!.settingsUpdatedSnackbarSuccessLabel] }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const createOrUpdateUpsellFilterEnabledAction = (upsellFilterEnabled: boolean): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            translationState: { translations },
            personalizationRulesSettingsState: { shouldCreate },
            personalizationSettingsSimilarProductRulesState: { fieldMasking, similarProductRules: currentSimilarProductRules }
        } = getState();
        // TODO(temp): bridge for the shared personalizationSettings document — see
        // personalization-settings-boost-rules/action.ts for the full explanation. `upsellFilterEnabled`
        // is a plain boolean so it can't itself signal "not created"; it shares a document field-mask
        // group with similarProductRules, so we borrow that field's null state as the existence signal.
        const isCreate = currentSimilarProductRules === null && shouldCreate;
        try {
            const response = isCreate
                ? await createUpsellFilterSettings(siteId, { upsellFilterEnabled })
                : await updateUpsellFilterSettings(siteId, { upsellFilterEnabled }, fieldMasking.update.upsellFilterEnabled);
            if (response.status === 200) {
                dispatch(setShouldCreate(false));
                dispatch(setUpsellFilterEnabled(response.data.upsellFilterEnabled!));
                dispatch(handleSuccessAction({ messages: [translations.personalizationSettings!.settingsUpdatedSnackbarSuccessLabel] }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const setSimilarProductRulesFormAction = (formAction: FormAction): AppThunk =>
    dispatch => dispatch(setFormState(formAction));

export const setCurrentSimilarProductRuleAction = (seed: string): AppThunk =>
    dispatch => dispatch(setCurrentSelectedRule(seed));

export const setSimilarProductRulesTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean; id: string }> | null
): AppThunk =>
    dispatch => dispatch(setTableState({ activeId, pagination, sorting }));

export const setSimilarProductRulesUploadAction = (uploadAction: UploadFormAction): AppThunk =>
    dispatch => dispatch(setUploadState(uploadAction));

export const removeSimilarProductRuleAction = (seed: string): AppThunk =>
    async (dispatch, getState) => {
        const { personalizationSettingsSimilarProductRulesState: { similarProductRules } } = getState();
        if (!similarProductRules) return;
        try {
            await dispatch(createOrUpdateSimilarProductRulesAction({
                ...similarProductRules,
                rules: similarProductRules.rules.filter(rule => rule.seed !== seed)
            }));
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const importSimilarProductRulesAction = (csvFile: File, importMode: CSVImportModesTypes = CSVImportModesTypes.APPEND): AppThunk<Promise<boolean>> =>
    async (dispatch, getState) => {
        const { personalizationSettingsSimilarProductRulesState: { similarProductRules } } = getState();
        try {
            const csvContents = await parseCSV(csvFile) as Array<{ [key: string]: string }>;
            const seedIds = new Set<string>();
            const csvRules: ProductRule[] = [];

            // The seedIds Set contains SeedProductIDs processed from the CSV to filter out duplicates.
            // Since a SeedProductID must be unique, only the first occurrence is considered valid.
            csvContents.forEach(row => {
                const seed = row['SeedProductID'] || '';

                if (seedIds.has(seed)) return;
                seedIds.add(seed);

                const boosted = row['PinnedIDs']?.split(',').map(item => item.trim()).filter(Boolean) ?? [];
                const blocked = row['BlockedIDs']?.split(',').map(item => item.trim()).filter(Boolean) ?? [];
                csvRules.push({ seed, boosted, blocked });
            });

            // REPLACE: the file becomes the whole list.
            // APPEND: saved rules stay, minus any seed the file re-defines.
            const existingRules = importMode === CSVImportModesTypes.REPLACE
                ? []
                : (similarProductRules?.rules ?? []).filter(rule => !seedIds.has(rule.seed));
            const finalRules = [...existingRules, ...csvRules];

            if (finalRules.length > 3500) return false;

            await dispatch(createOrUpdateSimilarProductRulesAction({ version: 1, rules: finalRules }));

            dispatch(getProductDetailsFromIdsOrSKus({ version: 1, rules: finalRules }));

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

export const getProductDetailsFromIdsOrSKus = (similarProductRules: SimilarProductRules): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        const productLookupResults = getWindowItem('personalizationProductLookupResults') ?? {};

        try {
            const productIds = new Set(
                similarProductRules?.rules.flatMap(rule => [
                    rule.seed,
                    ...rule.boosted,
                    ...rule.blocked
                ]) ?? []
            );

            const missingIds = [...productIds].filter(id => !productLookupResults[id]);
            if (missingIds.length === 0) {
                return;
            }

            const response = await getPersonalizationSettingsProductDetails(siteId, missingIds);

            if (response.status === 200) {
                // Some requested ids come back unmatched (delisted/invalid SKUs). Without a cache
                // entry for them they'd look "missing" forever and get re-requested on every load,
                // so cache a placeholder for anything the backend didn't resolve.
                const foundIds = new Set(response.data.flatMap(product => [product.id, product.sku]));
                const notFoundProducts: PersonalizationProductLookup[] = missingIds
                    .filter(id => !foundIds.has(id))
                    .map(id => ({
                        id,
                        sku: id,
                        name: id,
                        imageLink: '',
                        isInactive: false,
                        isExcluded: false
                    }));
                dispatch(setProductLookupResults([...response.data, ...notFoundProducts]));
                dispatch(syncSimilarProductRuleBucketsAction());
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };


const ruleProductIds = (rules?: ProductRule[]) => [
    ...new Set(
        rules
            ?.flatMap(rule => [
                rule.seed,
                ...(rule.boosted ?? []),
                ...(rule.blocked ?? [])
            ])
            .filter(Boolean) ?? []
    )
];

export const computeSimilarSeedProductOptions = (
    searchProducts: ProductSearchResultList | null,
    productLookupResults: Record<string, PersonalizationProductLookup>,
    similarProductRules: SimilarProductRules | null
) => {
    const searchProductOptions = searchProducts?.results?.map(product => ({
        label: product.name,
        id: product.uid ?? product.sku,
        imageUrl: product.imageUrl ?? productLookupResults[product.sku ?? product.uid]?.imageLink
    })) ?? [];
    const searchIds = new Set(searchProductOptions.map(p => p.id));

    return [
        ...ruleProductIds(similarProductRules?.rules)
            .filter(id => !searchIds.has(id))
            .map(id => ({
                label: productLookupResults[id]?.name ?? id,
                id,
                imageUrl: productLookupResults[id]?.imageLink
            })),
        ...searchProductOptions
    ];
};

export const computeSimilarProductCardOptions = (
    searchProducts: ProductSearchResultList | null,
    productLookupResults: Record<string, PersonalizationProductLookup>,
    similarProductRules: SimilarProductRules | null
) => {
    const searchProductOptions = searchProducts?.results?.map(product => ({
        label: product.name,
        id: product.uid ?? product.sku,
        imageUrl: product.imageUrl ?? productLookupResults[product.sku ?? product.uid]?.imageLink
    })) ?? [];

    return [
        ...ruleProductIds(similarProductRules?.rules).map(id => ({
            label: productLookupResults[id]?.name ?? id,
            id,
            imageUrl: productLookupResults[id]?.imageLink
        })),
        ...searchProductOptions
    ];
};
