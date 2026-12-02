import { AppThunk } from '@/store';
import { Product } from '@/models/SearchProducts';
import { RecommendationType } from '@/enums/rec-type';
import { prepareFieldTypeMapping } from '@/utils/generic';
import { getRecommendedProducts } from '@/services/api/boost-recs';
import { getWindowItem, setWindowItem } from '@/store/windowStore';
import { handleErrorAction } from '@/store/responseHandling/action';
import { getProductById, getSearchedProducts } from '@/services/api/product-list';
import { getProductDetails, getSearchCrossSellTerms } from '@/services/api/boost-admin';
import { Boost, Filter, RecommendProductRequestBody, SelectedProductType, BundleRecommendationProfile, RecommendationProductType } from '@/models/BundleRecommendationProfiles';
import { setIsRecommendedProductsErrorState, setIsRecommendedProductsLoadingState, setIsSelectedProductLoadingState, setSearchProducts, setFindProducts, setIsFindProductsLoadingState, setSeedProduct, setSelectedProduct, setRecommendedProducts, setIsSearchProductsLoadingState, resetBundleRecommendationProductsState, setPreviewCategories, setPreviewBrands, setPreviewSearchTerm, setSeedProductCategories, setSearchCrossSellTerms, setPreviewSearchTerms } from '@/store/bundle-recommendation-products/slice';

const TRENDING_TYPE = {
    SITE: 'site',
    CATEGORY: 'category',
    BRAND: 'brand'
};

type SearchQueryParams = {
    q?: string;
    page?: number;
    boost?: Boost;
    filter?: Filter;
    resultsPerPage?: number;
    disableMerchandising?: boolean;
    integratedSpellCorrect?: boolean;
    disableEmptyRequestProtection?: boolean;
    searchFilters?: Array<{ field: string, value: string, low?: string, high?: string, label?: string }>,
}

const prepareSearchQuery = (siteId: string, searchParams: SearchQueryParams) => {
    const params = new URLSearchParams();
    params.append('siteId', siteId);
    params.append('resultsFormat', 'native');
    params.append('redirectResponse', 'full');

    if (searchParams.q) params.append('q', searchParams.q);
    if (searchParams.page) params.append('page', searchParams.page.toString());
    if (searchParams.resultsPerPage) params.append('resultsPerPage', searchParams.resultsPerPage.toString());
    if (searchParams.disableMerchandising) params.append('disableMerchandising', `${searchParams.disableMerchandising}`);
    if (searchParams.integratedSpellCorrect !== undefined) params.append('integratedSpellCorrect', `${searchParams.integratedSpellCorrect}`);
    if (searchParams.disableEmptyRequestProtection) params.append('disableEmptyRequestProtection', `${searchParams.disableEmptyRequestProtection}`);

    if (searchParams.filter && searchParams.filter.rules.length > 0) {
        const rangeKeyMap = { '<': 'high', '>': 'low', };
        searchParams.filter.rules.forEach((rule) => {
            if (rule.operator && Object.keys(rangeKeyMap).includes(rule.operator)) {
                params.append(`filter.${rule.field}.${rangeKeyMap[rule.operator as keyof typeof rangeKeyMap]}`, rule.operand[0].toString());
            }
            else if (rule.operator === 'between') {
                params.append(`filter.${rule.field}.low`, rule.operand[0].toString());
                params.append(`filter.${rule.field}.high`, rule.operand[1].toString());
            }
            else if (rule.operator === '!=') {
                rule.operand.forEach((operand) => {
                    params.append(`filter.${rule.field}.not`, operand.toString());
                });
            }
            else {
                rule.operand.forEach((operand) => {
                    params.append(`filter.${rule.field}`, operand.toString());
                });
            }
        });
    }
    if (searchParams.searchFilters && searchParams.searchFilters.length > 0) {
        searchParams.searchFilters.forEach(({ field, value, low, high }) => {
            if (low && high) {
                params.append(`filter.${field}.low`, low);
                params.append(`filter.${field}.high`, high);
            } else {
                params.append(`filter.${field}`, value);
            }
        });
    }
    if (searchParams.boost && searchParams.boost.rules.length > 0) {
        searchParams.boost?.rules.forEach((b) => b.direction && params.append(`sort.${b.field}`, b.direction));
    }
    return params;
};

const getRecommendationTag = ({
    recType,
    recTypes,
    trendingType,
    category,
    brand,
    precision,
}: {
    recType: string;
    recTypes: Record<string, string>;
    trendingType?: string | null;
    category?: string;
    brand?: string;
    precision?: string;
}): {
    tag: string;
    categoryId?: string;
    brandId?: string;
} => {
    if (recType === recTypes.TRENDING_BUNDLE) {
        switch (trendingType) {
            case TRENDING_TYPE.CATEGORY:
                return {
                    tag: 'category-trending-bundle',
                    categoryId: category,
                };

            case TRENDING_TYPE.BRAND:
                return {
                    tag: 'brand-trending-bundle',
                    brandId: brand,
                };

            default:
                return {
                    tag: 'trending-bundle',
                };
        }
    }

    const supportsPrecision = [
        recTypes.CROSS_SELL_BUNDLE,
        recTypes.CART_CROSS_SELL_BUNDLE,
    ].includes(recType);

    if (!supportsPrecision || precision === 'all') {
        return { tag: recType };
    }

    return { tag: `${recType}-${precision}` };
};

export const resetSelectedProductAction = (): AppThunk =>
    (dispatch) => dispatch(setSelectedProduct(null));

export const setSeedProductAction = (product: Product, attributes: Partial<BundleRecommendationProfile>): AppThunk =>
    async (dispatch) => {
        if (!product) {
            dispatch(setSeedProduct(null));
            dispatch(setSeedProductCategories([]));
            return;
        }
        dispatch(setSeedProduct(product));
        dispatch(getSeedProductCategoriesAction(product.uid));
        dispatch(getRecommendedProductsAction(attributes));
    };

export const setPreviewCategoriesAction = (categories: string[]): AppThunk =>
    (dispatch) => {
        dispatch(setPreviewCategories(categories));
    };

export const setPreviewBrandsAction = (brands: string[]): AppThunk =>
    (dispatch) => {
        dispatch(setPreviewBrands(brands));
    };

export const setPreviewSearchTermAction = (searchTerm: string): AppThunk =>
    (dispatch) => {
        dispatch(setPreviewSearchTerm(searchTerm));
    };

export const resetBundleRecommendationProductsStateAction = (): AppThunk =>
    (dispatch) => dispatch(resetBundleRecommendationProductsState());

export const getProductDetailsAction = (
    productId: string,
    recType?: RecommendationType,
    numCommon?: number
): AppThunk =>
    async (dispatch, getState) => {
        dispatch(setIsSelectedProductLoadingState(true));
        try {
            const {
                websitesState: {
                    selectedWebsite: { siteId }
                }
            } = getState();

            const { data } = await getProductDetails(siteId, productId);
            const selectedProduct: SelectedProductType = {
                id: data.mappings.core.uid,
                sku: data.mappings.core.sku,
                name: data.mappings.core.name,
                brand: data.mappings.core.brand,
                price: data.mappings.core.price,
                totalViews: data.stats?.totalViews,
                totalSales: data.stats?.totalActions,
                contextualTags: data.stats?.filterIDs,
                imageUrl: data.mappings.core.thumbnailImageUrl,
                categories: data.categories ?? [],
                exclusions: data.exclusions,
                boosts: data.boosts ?? [],
                recType,
                numCommon
            };
            dispatch(setSelectedProduct(selectedProduct));
        }
        catch (err) {
            dispatch(setSelectedProduct(null));
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(setIsSelectedProductLoadingState(false));
        }
    };

export const getProductListAction = (isCustomDynamicProfile: boolean, searchQueryParams: SearchQueryParams, setBlockedProducts = false): AppThunk =>
    async (dispatch, getState) => {
        dispatch(setIsSearchProductsLoadingState(true));
        try {
            const { websitesState: { selectedWebsite: { siteId } } } = getState();
            const response = await getSearchedProducts(siteId, {}, prepareSearchQuery(siteId, searchQueryParams));
            if (setBlockedProducts) {
                setWindowItem('bundleRecommendationsBlockedItemsSearch', response.data);
            }
            if (isCustomDynamicProfile) {
                dispatch(setRecommendedProducts(response.data.results?.map(result => ({
                    'id': result.uid,
                    'uid': result.uid,
                    'imageUrl': result.thumbnailImageUrl,
                    'name': result.name,
                    'sku': result.sku,
                    'price': result.price
                })) ?? []));
            }
            else dispatch(setSearchProducts(response.data));
        }
        catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(setIsSearchProductsLoadingState(false));
        }
    };

export const getFindProductsAction = (searchQueryParams: SearchQueryParams): AppThunk =>
    async (dispatch, getState) => {
        dispatch(setIsFindProductsLoadingState(true));
        try {
            const { websitesState: { selectedWebsite: { siteId } } } = getState();
            const response = await getSearchedProducts(siteId, {}, prepareSearchQuery(siteId, searchQueryParams));
            dispatch(setFindProducts(response.data));
        }
        finally {
            dispatch(setIsFindProductsLoadingState(false));
        }
    };

export const getRecommendedProductsAction = (
    attributes: Partial<BundleRecommendationProfile>
        & {
            brand?: string,
            category?: string
        },
    source?: 'preview' | 'preset-category' | 'preset-brand' | 'preset-blocked' | 'preset-search-term'
): AppThunk =>
    async (dispatch, getState) => {
        const { brand, category, recType, filter, trendingType, precision, boost, presets } = attributes;

        dispatch(setIsRecommendedProductsErrorState(false));
        dispatch(setIsRecommendedProductsLoadingState(true));

        try {
            const {
                websitesState: { selectedWebsite: { id, siteId } },
                fieldsState: { fieldMapByKeyId, fieldMapByKeyName },
                bundleRecommendationProductsState: { seedProduct, previewCategories, previewBrands, previewSearchTerms },
                bundleRecommendationProfilesState: { recTypes }
            } = getState();

            if (recType === recTypes.CUSTOM_BUNDLE) {
                const uniqueFields = new Set(
                    [...(boost?.rules || []), ...(filter?.rules || [])].map(({ field }) => field)
                );

                const profileFields = [...uniqueFields]
                    .map(field => fieldMapByKeyId[fieldMapByKeyName[field]])
                    .filter(Boolean);

                const sourceProductFields = prepareFieldTypeMapping(profileFields, {});
                const payload = {
                    indexName: id,
                    size: 40,
                    fields: sourceProductFields,
                    display: null,
                    sort: boost?.rules
                        ?.filter(rule => ((rule.operand?.length || 0) > 0 || (rule.direction?.length || 0) > 0))
                        ?.map((rule) => ({
                            field: rule.field,
                            ...(rule.operator !== ''
                                ? {
                                    operator: rule.operator,
                                    operand: rule.operand,
                                }
                                : {
                                    direction: rule.direction,
                                }),
                        })) || [],
                    filter: filter?.rules?.map(rule => ({
                        'bool': 'or',
                        'field': 'u_' + rule.field,
                        'values': [...rule.operand],
                        'type': rule.operator
                    })) || []
                };

                const response = await getProductById(siteId, payload);

                dispatch(setRecommendedProducts(response.data.results?.map(result => ({
                    'id': result.uid,
                    'imageUrl': result.thumbnailImageUrl,
                    'name': result.name,
                    'sku': result.sku,
                    'price': result.price
                })) ?? []));

            }
            else {
                const { tag, categoryId: _trendingCategoryId, brandId: _trendingBrandId } = getRecommendationTag({
                    recType: recType as string,
                    recTypes,
                    trendingType,
                    category,
                    brand,
                    precision
                });

                // Fall back to presets when source is not 'preview'
                let profilesCategories = previewCategories;
                let profilesBrands = previewBrands;

                switch (source) {
                    case 'preset-category':
                        profilesCategories = presets?.categories ?? [];
                        break;

                    case 'preset-brand':
                        profilesBrands = presets?.brands ?? [];
                        break;

                    case 'preset-blocked':
                    case 'preset-search-term':
                    case 'preview':
                    default:
                        // Preserve the current preview selections.
                        break;
                }

                const seedProductToSend =
                    recType ===
                        (recTypes.TRENDING_BUNDLE &&
                            ['brand', 'site', 'category'].includes(trendingType ?? ''))
                        || recType?.includes(recTypes.SESSION_BUNDLE)
                        ? null
                        : seedProduct;

                const postBody: RecommendProductRequestBody = {
                    withRecInfo: true,
                    product: seedProductToSend?.uid ?? undefined,
                    filters: filter?.rules?.map((rule) => ({
                        field: rule.field,
                        type: rule.operator ?? '',
                        values: rule.operand,
                    })) ?? [],
                    beacon: false,
                    ...(previewSearchTerms.length > 0
                        && {
                        lastSearches: previewSearchTerms,
                    }),
                    profiles: [
                        {
                            tag: 'default-' + tag,
                            categories: profilesCategories,
                            brands: profilesBrands,
                            blockedItems: [
                                ...(presets?.blockedItems ?? [])
                            ],
                            SearchTerm: presets?.searchTerm ?? '',
                            // Preview only: the API defaults to 3 products when no limit is sent. Request 10, the
                            // maximum profile limit, so every product up to the saved limit is returned.
                            limit: 10
                        }
                    ]
                };

                const response = await getRecommendedProducts(siteId, postBody);

                dispatch(setRecommendedProducts(response.data[0].results?.map(p => ({
                    id: p.mappings.core.uid,
                    uid: p.mappings.core.uid,
                    imageUrl: p.mappings.core.thumbnailImageUrl,
                    name: p.mappings.core.name,
                    price: p.mappings.core.price?.toString() ?? '',
                    sku: p.mappings.core.sku,
                    recType: p.recInfo?.recType,
                    numCommon: p.recInfo?.numCommon,
                    bundleSeed: p.bundleSeed
                })) ?? []));
            }
        }
        catch (err) {
            dispatch(setIsRecommendedProductsErrorState(true));
        }
        finally {
            dispatch(setIsRecommendedProductsLoadingState(false));
        }
    };

export const getPinProductsAction = (pinningRules?: Array<{ uid: string }>): AppThunk =>
    async (dispatch, getState) => {
        const pinnedUids = pinningRules?.map(rule => rule.uid) || [];
        if (pinnedUids.length === 0) return;

        try {
            const { websitesState: { selectedWebsite: { id, siteId } } } = getState();

            const response = await getProductById(siteId, {
                indexName: id,
                fields: {
                    uid: 'text',
                    name: 'text',
                    sku: 'text',
                    price: 'float',
                    thumbnailImageUrl: 'text',
                },
                filter: [{
                    field: 'uid',
                    type: 'list',
                    bool: 'or',
                    values: pinnedUids,
                }],
                size: pinnedUids.length,
            });

            const pinProducts: Record<string, RecommendationProductType> = {};
            response.data.results?.forEach((item: any) => {
                const product: { [key: string]: any } = {};
                for (const [key, value] of Object.entries(item)) {
                    product[key.replace('u_', '')] = Array.isArray(value) ? value[0] : value;
                }
                pinProducts[product.uid] = {
                    id: product.uid,
                    imageUrl: product.thumbnailImageUrl,
                    name: product.name,
                    sku: product.sku,
                    price: product.price?.toString() ?? '',
                };
            });

            setWindowItem('bundleRecommendationsPinProducts', pinProducts);
        }
        catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const fetchBlockedItemsAction = (blockedUIDs: string[]): AppThunk =>
    async (dispatch, getState) => {
        const missingUIDs = blockedUIDs || [];
        if (missingUIDs.length === 0) return;

        try {
            const { websitesState: { selectedWebsite: { id, siteId } } } = getState();

            const response = await getProductById(siteId, {
                indexName: id,
                fields: {
                    uid: 'text',
                    name: 'text',
                },
                filter: [{
                    field: 'uid',
                    type: 'list',
                    bool: 'or',
                    values: missingUIDs,
                }],
                size: missingUIDs.length,
            });

            const blockedItemsMap = getWindowItem('bundleRecommendationsBlockedItems') || {};

            response.data.results?.forEach((item: any) => {
                const product: { [key: string]: any } = {};
                for (const [key, value] of Object.entries(item)) {
                    product[key.replace('u_', '')] = Array.isArray(value) ? value[0] : value;
                }
                if (product.uid) {
                    blockedItemsMap[product.uid] = {
                        id: product.uid,
                        label: product.name,
                    };
                }
            });

            setWindowItem('bundleRecommendationsBlockedItems', blockedItemsMap);
        }
        catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const getBlockedItemsSearchProductsAction = (searchQueryParams: SearchQueryParams): AppThunk =>
    async (dispatch, getState) => {
        dispatch(setIsSearchProductsLoadingState(true));
        try {
            const { websitesState: { selectedWebsite: { siteId } } } = getState();
            const response = await getSearchedProducts(siteId, {}, prepareSearchQuery(siteId, searchQueryParams));
            setWindowItem('bundleRecommendationsBlockedItemsSearch', response.data);
        }
        catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(setIsSearchProductsLoadingState(false));
        }
    };

export const getSeedProductCategoriesAction = (productId: string): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { websitesState: { selectedWebsite: { siteId } } } = getState();
            const { data } = await getProductDetails(siteId, productId);
            dispatch(setSeedProductCategories(data.categories ?? []));
        } catch {
            dispatch(setSeedProductCategories([]));
        }
    };

export const getSearchCrossSellTermsAction = (): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { websitesState: { selectedWebsite: { siteId } } } = getState();
            const response = await getSearchCrossSellTerms(siteId);
            dispatch(setSearchCrossSellTerms(response.data ?? []));
        } catch {
            dispatch(setSearchCrossSellTerms([]));
        }
    };

export const setPreviewSearchTermsAction = (searchTerms: string[]): AppThunk =>
    (dispatch) => {
        dispatch(setPreviewSearchTerms(searchTerms));
    };
