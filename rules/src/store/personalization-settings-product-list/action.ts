import uniq from 'lodash/uniq';
import { AppThunk } from '@/store';
import flatten from 'lodash/flatten';
import difference from 'lodash/difference';
import intersection from 'lodash/intersection';
import { FieldsState } from '@/store/fields/slice';
import { getSearchedProducts } from '@/services/api/product-list';
import { getWindowItem, setWindowItem } from '@/store/windowStore';
import { AdvancedRule, BasicRule, RuleStructure } from '@/models/PersonalizationSettings';
import { setIsSearchingMatchingProductsErrorState, setIsSearchingMatchingProductsState, setIsSearchingProductsErrorState, setIsSearchingProductsLoadingState, setMatchingProducts, setMatchingProductsCount, setTotalProducts, setTotalProductsCount } from '@/store/personalization-settings-product-list/slice';

export const getProductListAction = (query: string): AppThunk =>
    async (dispatch, getState) => {
        try {
            dispatch(setIsSearchingMatchingProductsErrorState(false));
            dispatch(setIsSearchingProductsLoadingState(true));
            const { websitesState: { selectedWebsite: { siteId } } } = getState();
            const params = new URLSearchParams();
            params.append('siteId', siteId);
            params.append('resultsFormat', 'native');

            params.append('redirectResponse', 'full');
            params.append('q', query);
            const response = await getSearchedProducts(siteId, {
                fields: ['uid', 'name', 'sku', 'imageUrl']
            }, params);
            if (response.status === 200) {
                // Index results by uid alongside the list itself, so callers can look a
                // selection up in O(1) instead of re-scanning `.results` with `.find()`.
                // Keyed by uid only - unlike sku, it's always present on every product.
                const resultsById: Record<string, typeof response.data.results[0]> = {};
                response.data.results.forEach(product => {
                    resultsById[product.uid] = product;
                });
                const currentProductSearch = getWindowItem('personalizationProductSearch') ?? { default: null, searched: null };
                setWindowItem('personalizationProductSearch', {
                    ...currentProductSearch,
                    [query ? 'searched' : 'default']: { results: response.data.results, resultsById }
                });
            }
        }
        catch (err) {
            dispatch(setIsSearchingProductsErrorState(true));
        }
        finally {
            dispatch(setIsSearchingProductsLoadingState(false));
        }
    };

export const getTotalProductsAction = (): AppThunk =>
    async (dispatch, getState) => {
        try {
            dispatch(setIsSearchingMatchingProductsErrorState(false));
            dispatch(setIsSearchingMatchingProductsState(true));
            const { websitesState: { selectedWebsite: { siteId } } } = getState();
            const params = new URLSearchParams();
            params.append('siteId', siteId);
            params.append('resultsFormat', 'native');
            params.append('resultsPerPage', '10000');
            params.append('page', '1');
            params.append('redirectResponse', 'full');
            params.append('disableMerchandising', '1');
            params.append('q', '');
            const response = await getSearchedProducts(siteId, {
                fields: ['uid'],
                includedFacets: ''
            }, params);

            if (response.status === 200) {
                dispatch(setTotalProducts(response.data.results.map((product) => product.uid)));
                dispatch(setTotalProductsCount(response.data.pagination.totalResults));
            }
        }
        catch (err) {
            dispatch(setIsSearchingMatchingProductsErrorState(true));
        }
        finally {
            dispatch(setIsSearchingMatchingProductsState(false));
        }
    };

const prepareFilter = (rule: { field: string, operator: string, operand: number[] | string[] }, isNumericRule: boolean) => {
    switch (rule.operator) {
        case '=':
            if (!isNumericRule) {
                return rule.operand.map((operand) => ({ [`filter.${rule.field}`]: operand }));
            }
            return rule.operand.map((operand) => ({
                [`filter.${rule.field}.low`]: operand,
                [`filter.${rule.field}.high`]: operand,
            }));
        case '!=': return rule.operand.length > 1
            ? rule.operand.map((operand) => ({ [`filter.${rule.field}.not`]: operand }))
            : [{
                [`filter.${rule.field}.not`]: rule.operand[0]
            }];
        case '<': return [{ [`filter.${rule.field}.high`]: rule.operand[0] }];
        case '>': return [{ [`filter.${rule.field}.low`]: rule.operand[0] }];
    }
    return null;
};

const addRulesToParams = (values: RuleStructure, fieldsState: FieldsState, filterParams: URLSearchParams) => {
    const sets = (values as AdvancedRule)?.sets;
    if (sets && Array.isArray(sets)) {
        sets.forEach(set => {
            addRulesToParams(set, fieldsState, filterParams);
        });
    }
    const rule = (values as BasicRule);
    if (rule.field === undefined || rule.operator === undefined || rule.operand === undefined) {
        return filterParams;
    }
    const filterObject = {
        field: rule.field,
        operator: rule.operator,
        operand: rule.operand
    };
    const { fieldMapByKeyId, fieldMapByKeyName } = fieldsState;
    const isNumericRule = ['integer', 'float'].includes(fieldMapByKeyId[fieldMapByKeyName[rule.field]]?.type);

    const filterParam: Record<string, string | number>[] | null = prepareFilter(filterObject, isNumericRule);
    if (filterParam !== null) {
        filterParam.forEach((param) => {
            const keys = Object.keys(param);
            keys.forEach(key => {
                filterParams.append(key, param[key].toString());
            });
        });
    }
    return filterParams;
};

export const getMatchingProductsAction = (rule: RuleStructure): AppThunk =>
    async (dispatch) => {
        try {
            dispatch(setIsSearchingMatchingProductsErrorState(false));
            dispatch(setIsSearchingMatchingProductsState(true));
            const matchedProducts = await dispatch(performMatchingProducts(rule));
            if (matchedProducts) {
                dispatch(setMatchingProductsCount(matchedProducts.length));
            } else {
                dispatch(setMatchingProductsCount(null));
            }
        }
        catch (err) {
            dispatch(setIsSearchingMatchingProductsErrorState(true));
        }
        finally {
            dispatch(setIsSearchingMatchingProductsState(false));
        }
    };

export const performMatchingProducts = (rule: RuleStructure): AppThunk<Promise<string[] | null>> =>
    async (dispatch, getState) => {
        const { fieldsState, personalizationSettingsProductListState: { totalProducts } } = getState();
        if ((rule.ruleType === 'basic')) {
            if ((rule.field && rule.operator && (rule.operand && rule.operand.length > 0))) {
                const filterParams = addRulesToParams(rule, fieldsState, new URLSearchParams());
                const matchingProductIds = await dispatch(searchForFilteredProducts(filterParams));
                return matchingProductIds;
            } else {
                return null;
            }
        }
        const advancedRule = rule as AdvancedRule;
        if (!advancedRule.sets || advancedRule.sets.length === 0) {
            return [];
        }
        const setType = advancedRule.setType;
        const productIds: string[][] = [];

        for (const r of (advancedRule.sets || [])) {
            const matchingProductIds = await dispatch(performMatchingProducts(r));
            if (Array.isArray(matchingProductIds) && matchingProductIds.length > 0) {
                productIds.push(matchingProductIds);
            }
        }

        if (setType === 'all') {
            return intersection(...productIds);
        }
        else if (setType === 'any') {
            return uniq(flatten(productIds));

        }
        else if (setType === 'none') {
            const unionIds = uniq(flatten(productIds));
            return difference(totalProducts, unionIds);
        }
        return [];
    };

export const searchForFilteredProducts = (filterParams: URLSearchParams): AppThunk<Promise<string[]>> =>
    async (dispatch, getState) => {
        try {
            const { personalizationSettingsProductListState: { matchedProducts } } = getState();
            const cacheKey = btoa(JSON.stringify(filterParams.toString()));
            if (matchedProducts?.[cacheKey]) {
                return matchedProducts[cacheKey];
            }

            const { websitesState: { selectedWebsite: { siteId } } } = getState();
            const params = new URLSearchParams();
            params.append('siteId', siteId);
            params.append('resultsFormat', 'native');
            params.append('resultsPerPage', '10000');
            params.append('page', '1');
            params.append('redirectResponse', 'full');
            params.append('disableMerchandising', '1');
            params.append('q', '');
            filterParams.forEach((value, key) => params.append(key, value));

            const response = await getSearchedProducts(siteId, {
                fields: ['uid'],
                includedFacets: ''
            }, params);

            const productIds = response.data.results.map((product) => product.uid);
            if (response.status === 200) {
                dispatch(setMatchingProducts({
                    key: cacheKey,
                    value: productIds
                }));
            }
            return productIds;
        }
        catch (err) {
            throw err;
        }
    };
