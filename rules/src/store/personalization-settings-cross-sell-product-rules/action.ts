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
import { CrossSellProductRules } from '@/models/PersonalizationSettingsCrossSellProductRules';
import { handleErrorAction, handleSuccessAction, ProcessedError } from '@/store/responseHandling/action';
import { createCrossSellProductRulesSettings, getCrossSellProductRulesSettings, updateCrossSellProductRulesSettings } from '@/services/api/personalization-settings-cross-sell-product-rules';
import { FormAction, setCrossSellProductRules, setCurrentSelectedRule, setFormState, setTableState, setUploadState, UploadFormAction } from '@/store/personalization-settings-cross-sell-product-rules/slice';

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

export const syncCrossSellProductRuleBucketsAction = (): AppThunk =>
    (_dispatch, getState) => {
        const { personalizationSettingsCrossSellProductRulesState: { crossSellProductRules } } = getState();
        const productLookupResults = getWindowItem('personalizationProductLookupResults') ?? {};

        setWindowItem('personalizationCrossSellRuleBuckets',
            computeProductRuleBuckets(crossSellProductRules?.rules, productLookupResults));
    };

export const getCrossSellProductRulesAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, personalizationSettingsCrossSellProductRulesState: { fieldMasking } } = getState();
        try {
            const response = await getCrossSellProductRulesSettings(siteId, fieldMasking.read);
            if (response.status === 200) {
                dispatch(setShouldCreate(false));
                dispatch(setCrossSellProductRules(response.data.crossSellProductRules ?? null));
                await dispatch(getProductDetailsFromIdsOrSKus(response.data.crossSellProductRules));
                dispatch(syncCrossSellProductRuleBucketsAction());
            }
        } catch (err) {
            if ((err as AxiosError).response?.status === 404) {
                dispatch(setShouldCreate(true));
            } else {
                dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
            }
        }
    };

export const createOrUpdateCrossSellProductRulesAction = (crossSellProductRules: CrossSellProductRules, activeId?: string | number): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            translationState: { translations },
            personalizationRulesSettingsState: { shouldCreate },
            personalizationSettingsCrossSellProductRulesState: { fieldMasking, crossSellProductRules: currentCrossSellProductRules }
        } = getState();
        // TODO(temp): bridge for the shared personalizationSettings document — see
        // personalization-settings-boost-rules/action.ts for the full explanation. Drop the
        // `&& shouldCreate` check once each resource fetches on its own route/mount.
        const isCreate = currentCrossSellProductRules === null && shouldCreate;
        try {
            const response = isCreate
                ? await createCrossSellProductRulesSettings(siteId, { crossSellProductRules })
                : await updateCrossSellProductRulesSettings(siteId, { crossSellProductRules }, fieldMasking.update);
            if (response.status === 200) {
                dispatch(setShouldCreate(false));
                dispatch(setCrossSellProductRules(response.data.crossSellProductRules));
                dispatch(syncCrossSellProductRuleBucketsAction());
                dispatch(setCrossSellProductRulesTableStateAction(activeId ?? null, null, null));
                dispatch(handleSuccessAction({ messages: [translations.personalizationSettings!.settingsUpdatedSnackbarSuccessLabel] }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const setCrossSellProductRulesFormAction = (formAction: FormAction): AppThunk =>
    dispatch => dispatch(setFormState(formAction));

export const setCurrentCrossSellProductRuleAction = (seed: string): AppThunk =>
    dispatch => dispatch(setCurrentSelectedRule(seed));

export const setCrossSellProductRulesTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean; id: string }> | null
): AppThunk =>
    dispatch => dispatch(setTableState({ activeId, pagination, sorting }));

export const setCrossSellProductRulesUploadAction = (uploadAction: UploadFormAction): AppThunk =>
    dispatch => dispatch(setUploadState(uploadAction));

export const removeCrossSellProductRuleAction = (seed: string): AppThunk =>
    async (dispatch, getState) => {
        const { personalizationSettingsCrossSellProductRulesState: { crossSellProductRules } } = getState();
        if (!crossSellProductRules) return;
        try {
            await dispatch(createOrUpdateCrossSellProductRulesAction({
                ...crossSellProductRules,
                rules: crossSellProductRules.rules.filter(rule => rule.seed !== seed)
            }, -1));
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const getProductDetailsFromIdsOrSKus = (crossSellProductRules: CrossSellProductRules): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        const productLookupResults = getWindowItem('personalizationProductLookupResults') ?? {};

        try {
            const productIds = new Set(
                crossSellProductRules?.rules.flatMap(rule => [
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
                dispatch(syncCrossSellProductRuleBucketsAction());
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };


export const importCrossSellProductRulesAction = (csvFile: File, importMode: CSVImportModesTypes = CSVImportModesTypes.APPEND): AppThunk<Promise<boolean>> =>
    async (dispatch, getState) => {
        const { personalizationSettingsCrossSellProductRulesState: { crossSellProductRules } } = getState();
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
                : (crossSellProductRules?.rules ?? []).filter(rule => !seedIds.has(rule.seed));
            const finalRules = [...existingRules, ...csvRules];

            if (finalRules.length > 3500) return false;

            await dispatch(createOrUpdateCrossSellProductRulesAction({ version: 1, rules: finalRules }));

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

export const computeCrossSellProductCardOptions = (
    searchProducts: ProductSearchResultList | null,
    productLookupResults: Record<string, PersonalizationProductLookup>,
    crossSellProductRules: CrossSellProductRules | null
) => {
    const searchProductOptions = searchProducts?.results?.map(product => ({
        label: product.name,
        id: product.uid ?? product.sku,
        imageUrl: product.imageUrl ?? productLookupResults[product.sku ?? product.uid]?.imageLink
    })) ?? [];

    return [
        ...ruleProductIds(crossSellProductRules?.rules).map(id => ({
            label: productLookupResults[id]?.name ?? id,
            id,
            imageUrl: productLookupResults[id]?.imageLink
        })),
        ...searchProductOptions
    ];
};

export const computeCrossSellSeedProductOptions = (
    searchProducts: ProductSearchResultList | null,
    productLookupResults: Record<string, PersonalizationProductLookup>,
    crossSellProductRules: CrossSellProductRules | null
) => {
    const searchProductOptions = searchProducts?.results?.map(product => ({
        label: product.name,
        id: product.uid ?? product.sku,
        imageUrl: product.imageUrl ?? productLookupResults[product.sku ?? product.uid]?.imageLink
    })) ?? [];
    const searchIds = new Set(searchProductOptions.map(p => p.id));

    return [
        ...ruleProductIds(crossSellProductRules?.rules)
            .filter(id => !searchIds.has(id))
            .map(id => ({
                label: productLookupResults[id]?.name ?? id,
                id: productLookupResults[id]?.id ?? id,
                imageUrl: productLookupResults[id]?.imageLink
            })),
        ...searchProductOptions
    ];
};
