import { AppThunk } from '@/store';
import { Campaign } from '@/models/Campaign';
import { getWindowItem } from '@/store/windowStore';
import { Product, SearchProducts } from '@/models/SearchProducts';
import { handleErrorAction } from '@/store/responseHandling/action';
import { getProductById, getSearchedProducts } from '@/services/api/product-list';
import { setSearchProductList, setSearchProductIds, setSearchProductDetailsMap, setSearchProductListLoading, setPreviewProductList, setPreviewProductListLoading, setFindProductList, setFindProductListLoading, setExampleProductList, setUnpinningRulesProducts, setBulkImportProductList, setProductFacets, setBoostMatchesMap, resetCampaignSearchProductsState } from '@/store/campaign-search-products/slice';

type SearchQueryParams = {
    q?: string;
    tag?: string;
    page?: number;
    resultsPerPage?: number;
    isHybridSearch?: boolean;
    includeBoostMatches?: boolean;
    disableMerchandising?: boolean,
    integratedSpellCorrect?: boolean,
    disableEmptyRequestProtection?: boolean,
    filters?: Array<{ field: string, value: string, low?: string, high?: string, label?: string }>,
    bgFilters?: Array<{ field: string, value: string }>,
}

const prepareSearchQuery = (siteId: string, searchParams: SearchQueryParams) => {
    const params = new URLSearchParams();

    params.append('siteId', siteId);
    params.append('resultsFormat', 'native');
    params.append('redirectResponse', 'full');
    params.append('page', `${searchParams.page ?? 1}`);
    params.append('resultsPerPage', `${searchParams.resultsPerPage ?? 30}`);
    params.append('isHybridEnabled', `${searchParams.isHybridSearch || false}`);

    if (searchParams.q) params.append('q', searchParams.q);
    if (searchParams.tag) params.append('tag', searchParams.tag);
    if (searchParams.includeBoostMatches) params.append('includeBoostMatches', `${searchParams.includeBoostMatches}`);
    if (searchParams.disableMerchandising) params.append('disableMerchandising', `${searchParams.disableMerchandising}`);
    if (searchParams.integratedSpellCorrect !== undefined) params.append('integratedSpellCorrect', `${searchParams.integratedSpellCorrect}`);
    if (searchParams.disableEmptyRequestProtection) params.append('disableEmptyRequestProtection', `${searchParams.disableEmptyRequestProtection}`);

    if (searchParams.filters && searchParams.filters.length > 0) {
        searchParams.filters.forEach(({ field, value, low, high }) => {
            if (low && high) {
                params.append(`filter.${field}.low`, low);
                params.append(`filter.${field}.high`, high);
            } else {
                params.append(`filter.${field}`, value);
            }
        });
    }
    if (searchParams.bgFilters && searchParams.bgFilters.length > 0) {
        searchParams.bgFilters.forEach(({ field, value }) => { params.append(`bgfilter.${field}`, value); });
    }
    return params;
};

const getFieldType = (fieldType: string) => {
    //elastic search field type mapping
    switch (fieldType) {
        case 'float':
        case 'integer':
        case 'html':
        case 'boolean':
            return fieldType;
        case 'code':
            return 'ngram';
        case 'string':
        default:
            return 'text';
    };
};

export const resetCampaignSearchProductsStateAction = (): AppThunk => {
    return (dispatch: any) => {
        dispatch(resetCampaignSearchProductsState());
    };
};

export const setSearchProductListLoadingAction = (isLoading: boolean): AppThunk => {
    return (dispatch) => {
        dispatch(setSearchProductListLoading(isLoading));
    };
};

export const setSearchProductListAction = (searchProducts: SearchProducts): AppThunk => {
    return (dispatch) => {
        const boostMatchesMap = searchProducts.boostMatches?.rules.reduce<Record<string, Set<string>>>(
            (map, rule) => {
                const id = JSON.stringify({
                    field: rule.field,
                    operator: rule.operator,
                    operand: rule.operand,
                });

                map[id] = new Set(rule.productIds);
                return map;
            },
            {}
        ) || {};

        dispatch(setSearchProductList(searchProducts));
        dispatch(setBoostMatchesMap(boostMatchesMap));
        dispatch(setSearchProductIds(searchProducts.results));
    };
};

export const setSearchProductDetailsMapAction = (searchProductDetailsMap: { [productId: string]: Product }): AppThunk => {
    return (dispatch) => {
        dispatch(setSearchProductDetailsMap(searchProductDetailsMap));
    };
};

export const getSearchProductListAction = (searchQueryParams: SearchQueryParams, searchBody: { [key: string]: any }): AppThunk<Promise<SearchProducts>> =>
    async (dispatch, getState) => {
        try {
            const { websitesState: { selectedWebsite: { siteId } } } = getState();
            const response = await getSearchedProducts(siteId, searchBody, prepareSearchQuery(siteId, searchQueryParams));
            return response.data;
        }
        catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
            return {} as SearchProducts;
        }
    };

export const getSearchProductDetailsAction = (
    keys: Array<string>,
    sort: ({ operator: string; operand: any; field: string; } | { direction: string; field: string; })[]
): AppThunk =>
    async (dispatch, getState) => {
        try {
            const {
                feedsState: { firstFeed },
                fieldsState: { fields, fieldMapByKeyId },
                websitesState: { selectedWebsite: { id, siteId } },
                campaignEditorState: {
                    activeSearchContext,
                    parentCampaignEditorState: { triggers, contexts },
                },
            } = getState();

            const triggerFilters = triggers[activeSearchContext]?.data?.filters ?? [];
            const contextFilters = contexts[activeSearchContext]?.data?.filters ?? [];
            const filters = triggerFilters.length > 0 ? triggerFilters : contextFilters;

            const searchProductDetailsMap = getWindowItem('campaign-searchProductDetailsMap');
            const displayFields = fields.map(f => fieldMapByKeyId[f]).filter((f) =>
                f.searchable
                || f.displayed
                || f.faceted
                || f.comparable
                || f.sorted
                || f.highlighted
            ).reduce((acc, curr) => {
                acc[`u_${curr.name}`] = getFieldType(curr.type);
                return acc;
            }, {
                id: 'text',
                uid: 'text',
                sku: 'text',
                name: 'text',
                price: 'float',
                groupId: 'text',
                thumbnailImageUrl: 'text',
                parentImageUrl: 'text',
                matchedImageUrl: 'text',
                variants: 'text'
            } as { [name: string]: string });

            const keyChunks: string[][] = [];
            for (let i = 0; i < keys.length; i += 100) {
                keyChunks.push(keys.slice(i, i + 100));
            }

            const promises = keyChunks.map((chunk) =>
                getProductById(siteId, {
                    siteId: siteId,
                    indexName: id,
                    type: firstFeed?.id ?? 0,
                    display: Object.keys(displayFields),
                    fields: displayFields,
                    filter: [
                        {
                            field: 'groupId',
                            type: 'list',
                            bool: 'or',
                            values: chunk,
                        },
                        ...Object.values(
                            filters.reduce((acc, filter) => {
                                const key = `u_${filter.field}`;

                                if (!acc[key]) {
                                    acc[key] = {
                                        field: key,
                                        type: 'list',
                                        bool: 'or',
                                        values: [],
                                    };
                                }

                                acc[key].values.push(filter.value);

                                return acc;
                            }, {} as Record<string, { field: string; type: string; bool: string; values: string[] }>)
                        )
                    ],
                    sort: sort,
                    size: chunk.length,
                })
            );

            const responses = await Promise.all(promises);

            // Flatten and transform results
            const updatedArray = responses.flatMap(({ data: productsById }) =>
                productsById.results?.map((item: any) => {
                    const newItem: { [key: string]: any } = {};
                    for (const [key, value] of Object.entries(item)) {
                        const newKey = key.replace('u_', '');
                        newItem[newKey] = Array.isArray(value) ? value[0] : value;
                    }
                    return newItem;
                })
            ).filter(f => f !== undefined);

            dispatch(setSearchProductDetailsMap({
                ...searchProductDetailsMap,
                ...updatedArray.reduce((acc: Record<string, any>, item: any) => {
                    acc[item.groupId] = item;
                    return acc;
                }, {})
            }));
        }
        catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const getPreviewProductListAction = (searchQueryParams: SearchQueryParams, searchBody: { [key: string]: any }): AppThunk =>
    async (dispatch, getState) => {
        try {
            const previewProducts = getWindowItem('campaign-previewProductList');
            // Skeleton only for the first load; a refetch keeps the current grid until results arrive.
            if (!previewProducts) dispatch(setPreviewProductListLoading(true));
            const { websitesState: { selectedWebsite: { siteId } } } = getState();
            const response = await getSearchedProducts(siteId, searchBody, prepareSearchQuery(siteId, searchQueryParams));

            const boostMatchesMap = response.data.boostMatches?.rules.reduce<Record<string, Set<string>>>(
                (map, rule) => {
                    const id = JSON.stringify({
                        field: rule.field,
                        operator: rule.operator,
                        operand: rule.operand,
                    });

                    map[id] = new Set(rule.productIds);
                    return map;
                },
                {}
            ) || {};

            dispatch(setBoostMatchesMap(boostMatchesMap));
            dispatch(setPreviewProductList({
                ...response.data,
                results: [
                    ...(searchQueryParams.page !== 1 ? (previewProducts?.results ?? []) : []),
                    ...response.data.results
                ]
            }));
        }
        catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(setPreviewProductListLoading(false));
        }
    };

export const fetchExampleProductListAction = (searchQueryParams: SearchQueryParams, searchBody: { [key: string]: any }): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { websitesState: { selectedWebsite: { siteId } } } = getState();
            const response = await getSearchedProducts(siteId, searchBody, prepareSearchQuery(siteId, searchQueryParams));
            dispatch(setExampleProductList(response.data));
        }
        catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const fetchFindProductListAction = (searchQueryParams: SearchQueryParams, searchBody: { [key: string]: any }): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { websitesState: { selectedWebsite: { siteId } } } = getState();
            dispatch(setFindProductListLoading(true));
            const response = await getSearchedProducts(siteId, searchBody, prepareSearchQuery(siteId, searchQueryParams));
            dispatch(setFindProductList(response.data));
        }
        catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(setFindProductListLoading(false));
        }
    };

export const fetchProductFacetsAction = (searchQueryParams: SearchQueryParams, searchBody: { [key: string]: any }): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { websitesState: { selectedWebsite: { siteId } } } = getState();
            const response = await getSearchedProducts(siteId, searchBody, prepareSearchQuery(siteId, searchQueryParams));
            dispatch(setProductFacets(response.data.facets));
        }
        catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const getProductsByBulkImportAction = (keys: Array<string>): AppThunk =>
    async (dispatch, getState) => {
        try {
            const {
                websitesState: { selectedWebsite: { id, siteId } },
                feedsState: { firstFeed },
                fieldsState: { fields, fieldMapByKeyId }
            } = getState();
            const promises: Promise<any>[] = [];
            const displayFields = fields.map(f => fieldMapByKeyId[f]).filter((f) =>
                f.searchable ||
                f.displayed ||
                f.faceted ||
                f.comparable ||
                f.sorted ||
                f.highlighted
            ).reduce((acc, curr) => {
                acc[`u_${curr.name}`] = getFieldType(curr.type);
                return acc;
            }, {
                id: 'text',
                uid: 'text',
                sku: 'text',
                name: 'text',
                price: 'float',
                groupId: 'text',
                thumbnailImageUrl: 'text',
                parentImageUrl: 'text',  //TODO: Remove it(variants, parentImageUrl) in future with proper verification
                variants: 'text',
                matchedImageUrl: 'text'
            } as { [name: string]: string });

            ['uid', 'sku'].forEach((key: string) => {
                promises.push(getProductById(siteId, {
                    siteId: siteId,
                    indexName: id,
                    type: firstFeed?.id ?? 0,
                    display: Object.keys(displayFields),
                    fields: displayFields,
                    filter: [{
                        field: key,
                        type: 'list',
                        bool: 'or',
                        values: keys
                    }],
                    'size': keys.length //TODO: in traditional SMC currently we are passing as is payload, in future we can have validation
                }));
            });

            const [{ data: productsById }, { data: productsBySKU }] = await Promise.all(promises);

            if (productsById.results || productsBySKU.results) {
                const result = productsById.totalResults > productsBySKU.totalResults
                    ? productsById.results : productsBySKU.results;

                const updatedObject = result.reduce((acc: Record<string, any>, item: any) => {
                    const newItem: Record<string, any> = {};

                    for (const [key, value] of Object.entries(item)) {
                        const newKey = key.replace('u_', '');
                        // A site field named like a core field (e.g. u_sku) must not overwrite it: keys are matched on the core value
                        if (newKey !== key && newKey in item) continue;
                        newItem[newKey] = Array.isArray(value) ? value[0] : value;
                    }

                    const key = productsById.totalResults > productsBySKU.totalResults ? 'uid' : 'sku';
                    acc[newItem[key]] = newItem;

                    return acc;
                }, {});

                const updatedArray = keys.filter(k => updatedObject[k]).map(k => updatedObject[k]);

                dispatch(setBulkImportProductList(updatedArray));
            }
            else {
                dispatch(setBulkImportProductList([]));
            }
        }
        catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const getUnpinningRulesProductsAction = (pinnedProducts: Array<{ code: string, position: number }>, unpinningRules: Array<{ field: string, operator: string, operand: string[] }>): AppThunk =>
    async (dispatch, getState) => {
        try {
            const {
                feedsState: { firstFeed },
                websitesState: { selectedWebsite: { id, siteId } },
                fieldsState: { fieldMapByKeyName, fieldMapByKeyId }
            } = getState();

            const validUnpinningRules = unpinningRules?.reduce((acc, rule) => {
                if (rule.field !== '' && rule.operand.length > 0) {
                    acc.push(rule);
                }
                return acc;
            }, [] as Campaign['unpinningRules']) || [];

            if (validUnpinningRules.length > 0) {

                const pinnedProductCodes = pinnedProducts.map(p => p.code);
                const fields = validUnpinningRules.reduce<Record<string, string>>(
                    (acc, rule) => {
                        acc[`u_${rule.field}`] = getFieldType(fieldMapByKeyId[fieldMapByKeyName?.[rule.field]]?.type);
                        return acc;
                    },
                    {
                        groupId: 'text',
                    }
                );

                const response = await getProductById(siteId, {
                    indexName: id,
                    type: firstFeed?.id ?? 0,
                    display: ['groupId'],
                    fields,
                    pins: pinnedProductCodes,
                    unpinningRules: validUnpinningRules,
                    pinsOnly: true,
                    size: pinnedProducts.length,
                });

                const groupIdSet = new Set(
                    response.data.results
                        ?.map((item) => item?.groupId?.[0])
                        ?.filter(Boolean)
                );

                const updatedArray = pinnedProductCodes.filter((productCode) => !groupIdSet.has(productCode));
                dispatch(setUnpinningRulesProducts(updatedArray));
            }
            else dispatch(setUnpinningRulesProducts([]));

        }
        catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
