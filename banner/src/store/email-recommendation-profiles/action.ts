import { AppThunk } from '@/store';
import { emitEvent } from '@/hooks/useEventBus';
import { Product } from '@/models/SearchProducts';
import { AxiosResponse } from '@/services/api/http/types';
import { prepareFieldTypeMapping } from '@/utils/generic';
import { getRecommendedProducts } from '@/services/api/boost-recs';
import SearchConfigurationName from '@/enums/search-configuration-name';
import { getProductById, getSearchedProducts } from '@/services/api/product-list';
import { setEditorHeaderValuesAction } from '@/store/email-recommendation-editor/action';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { create, getList, remove, update, uploadTemplate } from '@/services/api/email-recommendations-profiles';
import { setPreviewCategoriesAction, setPreviewBrandsAction, setPreviewSearchTermAction } from '@/store/email-recommendation-products/action';
import { getEmailIntegrationInstructions, getMarketingAutomationProviders, getPreviewHtml, getProductCardTags, getProductDetails, getSmsIntegrationInstructions, publishProfileUpdated } from '@/services/api/boost-admin';
import { Boost, Filter, IntegrationHtmlRequestType, LayoutSettings, EmailRecommendationProfile, PreviewHtmlRequestType, RecommendProductRequestBody, SelectedProductType, ProductCardTag } from '@/models/EmailRecommendationProfiles';
import { setRecommendations, setCurrentRecommendation, setIsLoadingState, FormAction, setFormState, setTableState, setMarketingAutomationProviders, setIsRecommendedProductsErrorState, setIsRecommendedProductsLoadingState, setIsSelectedProductLoadingState, setIsSelectedProductErrorState, setSearchProducts, setSeedProduct, setProductCardTags, setSelectedProduct, setRecommendedProducts, setIsSearchProductsLoadingState, setIsIntegrationInstructionsErrorState, setIsIntegrationInstructionsLoadingState, setOpenDiscardDialogWhenClickedOnName, setEmailIntegrationInstructions, setSMSIntegrationInstructions, setIsTestPreviewLoadingState, setTestPreviewHtml, setIsProductCardTagsLoading, setCreateDraft, setTestPreviewHtmlDialogOpen, setCursorPaginationState } from '@/store/email-recommendation-profiles/slice';

const TRENDING_TYPE = {
    SITE: 'site',
    CATEGORY: 'category',
    BRAND: 'brand'
};
//TODO: Keep sync actions on top and Async below that
export const setCurrentRecommendationAction = (recommendation: EmailRecommendationProfile): AppThunk =>
    (dispatch) => {
        dispatch(setCurrentRecommendation(recommendation));
        dispatch(setEditorHeaderValuesAction({
            label: recommendation.label,
            emailServiceProvider: recommendation.emailServiceProvider,
            campaignType: recommendation.emailType,
            recType: recommendation.recType,
            trendingType: recommendation.trendingType ?? '',
        }));
        dispatch(setPreviewCategoriesAction(recommendation.presets?.categories ?? []));
        dispatch(setPreviewBrandsAction(recommendation.presets?.brands ?? []));
        dispatch(setPreviewSearchTermAction(recommendation.presets?.searchTerm ?? ''));
        emitEvent('URL_QUERY_SET', { key: 'editid', value: recommendation?.id });
    };

export const toggleIsLoadingAction = (isLoading: boolean): AppThunk =>
    (dispatch) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const openDiscardDialogWhenClickedOnNameAction = (): AppThunk =>
    (dispatch) => {
        dispatch(setOpenDiscardDialogWhenClickedOnName(true));
    };


export const closeDiscardDialogWhenClickedOnNameAction = (): AppThunk =>
    (dispatch) => {
        dispatch(setOpenDiscardDialogWhenClickedOnName(false));
    };

export const setTestPreviewHtmlDialogOpenAction = (isOpen: boolean): AppThunk =>
    (dispatch) => {
        dispatch(setTestPreviewHtmlDialogOpen(isOpen));
    };

export const setTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean, id: string }> | null): AppThunk =>
    async (dispatch: any) =>
        dispatch(setTableState({ activeId, pagination, sorting }));

export const setFormAction = (formAction: FormAction): AppThunk =>
    (dispatch) => {
        dispatch(setFormState(formAction));
    };

export const setCreateDraftAction = (draft: EmailRecommendationProfile | null): AppThunk =>
    (dispatch) => {
        dispatch(setCreateDraft(draft));
    };

export const setSelectedProductAction = (product: SelectedProductType | null): AppThunk =>
    (dispatch) => {
        dispatch(setSelectedProduct(product));
    };

export const getRecommendationsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            emailRecommendationProfilesState: { cursorPaginationState: { pageSize, nextPageToken } }
        } = getState();
        try {
            const response = await getList(siteId, {
                pageSize,
                pageToken: nextPageToken
            });
            if (response.status === 200) {
                dispatch(setRecommendations(response.data.profiles));
                dispatch(setCursorPaginationState({ nextPageToken: response.data.nextPageToken ?? null }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const getMarketingAutomationProvidersAction = (): AppThunk =>
    async (dispatch) => {
        try {
            const response = await getMarketingAutomationProviders();
            if (response.status === 200) {
                const sortedProviders = [...response.data].sort((a, b) =>
                    a.name.localeCompare(b.name)
                );
                dispatch(setMarketingAutomationProviders(sortedProviders));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const createRecommendationAction = (newRecommendation: EmailRecommendationProfile): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId, platform } },
            usersState: { currentUser }, // TODO: Check this code when user state is implemented
            emailRecommendationProfilesState: { recommendations },
            translationState: { translations },
        } = getState();

        try {
            const { messagingProviderSyncedAt: _, ...recommendationWithoutSyncedAt } = newRecommendation;
            const response = await create(siteId, {
                ...recommendationWithoutSyncedAt,
                userId: currentUser?.id ?? -1,
                platform
            });
            if (response.status === 200) {
                dispatch(setRecommendations([...recommendations, response.data]));
                dispatch(setTableStateAction(response.data.id ?? null, null, null));
                await dispatch(publishProfileUpdatedAction());
                dispatch(handleSuccessAction({
                    messages: [translations.marketingAutomation!.createFormSnackbarsuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const updateRecommendationAction = (recommendation: EmailRecommendationProfile): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId, platform } },
            usersState: { currentUser }, // TODO: Check this code when user state is implemented
            // emailRecommendationProfilesState: { recommendations },
            translationState: { translations },
        } = getState();
        try {
            const { messagingProviderSyncedAt: _, ...recommendationWithoutSyncedAt } = recommendation;
            const response = await update(siteId, {
                ...recommendationWithoutSyncedAt,
                userId: currentUser?.id ?? -1,
                platform,
            });
            if (response.status === 200) {
                // TODO: Temp change since update endpoint doesn't respond with pins and presets
                // dispatch(setRecommendations(recommendations.map(rec => rec.id === recommendation.id ? { ...recommendation, ...response.data } : rec)));
                dispatch(setTableStateAction(recommendation.id!, null, null));
                await dispatch(getRecommendationsAction());
                await dispatch(publishProfileUpdatedAction());
                dispatch(handleSuccessAction({
                    messages: [translations.marketingAutomation!.editFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const removeRecommendationAction = (recommendationId: number): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            translationState: { translations },
            emailRecommendationProfilesState: { recommendations },
        } = getState();
        try {
            const response = await remove(siteId, recommendationId);
            if (response.status === 200) {
                dispatch(setRecommendations(recommendations.filter(rec => rec.id !== recommendationId)));
                dispatch(setTableStateAction(-1, null, null));
                await dispatch(publishProfileUpdatedAction());
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translations.marketingAutomation!.deleteDialogSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const updateUploadTemplateAction = (tag: string): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            externalAuthorizationsState: { providers: { dotdigital } },
            emailRecommendationProfilesState: { recommendations },
            translationState: { translations }
        } = getState();
        try {
            const recommendation = recommendations.find((rec) => rec.tag === tag);
            const response = await uploadTemplate(
                siteId,
                dotdigital?.credentials?.username ?? '',
                dotdigital?.credentials?.password ?? '',
                recommendation ?? {} as EmailRecommendationProfile
            );
            if (response.status === 204) {
                dispatch(handleSuccessAction({
                    messages: [translations.marketingAutomation!.syncToDotdigitalEditFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true, throwError: true }));
        }
    };

export const getProductListAction = (query: string): AppThunk =>
    async (dispatch, getState) => {
        try {
            dispatch(setIsSelectedProductErrorState(false));
            dispatch(setIsSearchProductsLoadingState(true));
            const { websitesState: { selectedWebsite: { siteId } } } = getState();
            const params = new URLSearchParams();
            params.append('siteId', siteId);
            params.append('resultsFormat', 'native');
            params.append('redirectResponse', 'full');
            params.append('q', query);
            const response = await getSearchedProducts(siteId, {}, params);

            if (response.status === 200) {
                dispatch(setSearchProducts(response.data));
            }
        }
        catch (err) {
            dispatch(setIsSelectedProductErrorState(true));
        }
        finally {
            dispatch(setIsSearchProductsLoadingState(false));
        }
    };

export const setSeedProductAction = (product: Product, { recType, filter, trendingType, precision, boostAndSorts }: { recType: string, filter: Filter, trendingType: string | null, precision: string, boostAndSorts: Boost }): AppThunk =>
    async (dispatch) => {
        dispatch(setSeedProduct(product));
        dispatch(getRecommendedProductsAction({ recType, filter, trendingType, precision, boostAndSorts }));
    };

export const getProductDetailsAction = (productId: string): AppThunk =>
    async (dispatch, getState) => {
        try {
            dispatch(setIsSelectedProductErrorState(false));
            dispatch(setIsSelectedProductLoadingState(true));
            dispatch(setSelectedProduct({ id: productId }));

            const { websitesState: { selectedWebsite: { siteId } } } = getState();
            const response = await getProductDetails(siteId, productId);

            if (response.status === 200) {
                const { data } = response;
                const selectedProduct: SelectedProductType = {
                    brand: data.mappings.core.brand,
                    categories: data.categories ?? [],
                    contextualTags: data.stats?.filterIDs,
                    id: data.mappings.core.uid,
                    imageUrl: data.mappings.core.thumbnailImageUrl,
                    name: data.mappings.core.name,
                    price: data.mappings.core.price,
                    sku: data.mappings.core.sku,
                    totalSales: data.stats?.totalActions,
                    totalViews: data.stats?.totalViews
                };
                dispatch(setSelectedProduct(selectedProduct));
            }
        }
        catch (err) {
            dispatch(setIsSelectedProductErrorState(true));
        }
        finally {
            dispatch(setIsSelectedProductLoadingState(false));
        }
    };

export const getRecommendedProductsAction = ({ recType, filter, trendingType, precision, boostAndSorts }: { filter: Filter, recType: string, trendingType: string | null, precision: string, boostAndSorts: Boost }): AppThunk =>
    async (dispatch, getState) => {
        try {
            dispatch(setIsRecommendedProductsErrorState(false));
            dispatch(setIsRecommendedProductsLoadingState(true));
            const {
                websitesState: { selectedWebsite: { id: sourceWebsiteId, siteId } },
                fieldsState: { fieldMapByKeyId, fieldMapByKeyName },
                emailRecommendationProfilesState: { recTypes, seedProduct } } = getState();
            if (!seedProduct && recType !== recTypes.TRENDING) return;
            if (recType === recTypes.CUSTOM) {
                const profileFields = [...new Set(
                    [
                        ...boostAndSorts.rules,
                        ...filter.rules
                    ].map(rule => rule.field)
                ).values()
                ].map(field => fieldMapByKeyId[fieldMapByKeyName[field]]);
                const sourceProductFields = prepareFieldTypeMapping(profileFields, {});
                const payload = {
                    indexName: sourceWebsiteId,
                    size: 40,
                    fields: sourceProductFields,
                    display: null,
                    sort: boostAndSorts.rules
                        .filter(rule =>
                            (rule.direction && rule.direction !== '')
                            || (rule.operand ? rule.operand.length > 0 : true)
                        )
                        .map(rule =>
                            rule.direction && rule.direction !== ''
                                ? { field: rule.field, direction: rule.direction }
                                : rule
                        ),
                    filter: filter.rules.map(rule => ({
                        'bool': 'or',
                        'field': 'u_' + rule.field,
                        'values': [...rule.operand],
                        'type': rule.operator
                    }))
                };
                const response = await getProductById(siteId, payload);
                if (response.status === 200) {
                    dispatch(setRecommendedProducts(response.data.results.map(result => ({
                        'id': result.uid,
                        'imageUrl': result.thumbnailImageUrl,
                        'name': result.name,
                        'sku': result.sku,
                        'price': result.price
                    }
                    ))));
                }
            } else {

                let tag = recType;
                if (recType === recTypes.TRENDING) {
                    if (trendingType === TRENDING_TYPE.SITE) {
                        tag = 'trending';
                    }
                }

                if (recType === recTypes.CROSS_SELL
                    || recType === recTypes.SIMILAR
                    || recType === recTypes.CART_CROSS_SELL
                    || recType === recTypes.BUNDLE) {

                    if (recType === recTypes.BUNDLE) {
                        tag = 'cross-sell';
                    }

                    if (precision !== 'all') {
                        tag = tag + '-' + precision;
                    }
                }
                const postBody: RecommendProductRequestBody = {
                    tags: ['default-' + tag],
                    withRecInfo: true,
                    product: undefined,
                    filters: undefined,
                    beacon: false
                };
                if (seedProduct?.id) {
                    postBody['product'] = seedProduct.sku;
                }

                if (recType === recTypes.CUSTOM) {
                    postBody['filters'] = filter.rules.map((rule) => (
                        {
                            field: rule.field,
                            type: rule.operator ?? '',
                            values: rule.operand,
                        }
                    ));
                }

                const response = await getRecommendedProducts(siteId, postBody);
                if (response.status === 200) {
                    dispatch(setRecommendedProducts(response.data[0].results?.map(p => ({
                        id: p.mappings.core.uid,
                        imageUrl: p.mappings.core.thumbnailImageUrl,
                        name: p.mappings.core.name,
                        price: p.mappings.core.price?.toString() ?? '',
                        sku: p.mappings.core.sku,
                    }
                    )) ?? []));
                }
            }
        }
        catch (err) {
            dispatch(setIsRecommendedProductsErrorState(true));
        }
        finally {
            dispatch(setIsRecommendedProductsLoadingState(false));
        }
    };

export const getProductCardTagsAction = (): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { websitesState: { selectedWebsite: { siteId } },
                searchConfigurationsState: { searchConfigurations }
            } = getState();
            const response = await getProductCardTags(siteId);
            if (response.status === 200) {
                let implementationTypeValues: string[] = [];
                try {
                    const value = searchConfigurations?.[SearchConfigurationName.IMPLEMENTATION_TYPE]?.value;

                    implementationTypeValues = value
                        ? (() => {
                            try {
                                return JSON.parse(value);
                            } catch {
                                return [value];
                            }
                        })()
                        : [];

                } catch (error) {
                    implementationTypeValues = [];
                }
                const normalizedImplTypes = implementationTypeValues.map((implType) => implType.trim().toLowerCase());

                dispatch(setProductCardTags(response.data.filter((tag) =>
                    normalizedImplTypes.includes(tag.integrationType.trim().toLowerCase())
                )));
            }
        }
        catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(setIsProductCardTagsLoading(false));
        }
    };

export const getIntegrationInstructionsAction = (tag: string, provider: string, layoutSettings: LayoutSettings, callEmailApi: boolean): AppThunk =>
    async (dispatch, getState) => {
        try {
            dispatch(setIsIntegrationInstructionsErrorState(false));
            dispatch(setIsIntegrationInstructionsLoadingState(true));
            const { websitesState: { selectedWebsite: { platform, siteId } } } = getState();
            const smsApiParams = new URLSearchParams();
            smsApiParams.append('smsServiceProvider', provider);
            smsApiParams.append('platform', platform);
            smsApiParams.append('tag', tag);
            const requestBody: IntegrationHtmlRequestType = {
                tag,
                platform,
                marketingAutomationProvider: provider,
                layoutSettings
            };
            const promises: Promise<AxiosResponse<string | { productLink: string, productImage: string }>>[] = [
                getSmsIntegrationInstructions(siteId, smsApiParams)
            ];
            if (callEmailApi) {
                promises.push(getEmailIntegrationInstructions(siteId, requestBody));
            }
            const response = await Promise.allSettled(promises);
            for (const result of response) {
                if (result.status === 'rejected') {
                    throw result.reason;
                }
            }
            if (response[0].status === 'fulfilled' && response[0].value.status === 200) {
                const data = response[0].value.data as { productLink: string, productImage: string };
                dispatch(setSMSIntegrationInstructions({
                    productImage: data.productImage,
                    productLink: data.productLink
                }));
            }
            if (callEmailApi && response[1].status === 'fulfilled' && response[1].value.status === 200) {
                dispatch(setEmailIntegrationInstructions(response[1].value.data as string));
            }
        }
        catch (err) {
            dispatch(setIsIntegrationInstructionsErrorState(true));
            dispatch(setSMSIntegrationInstructions({
                productImage: '',
                productLink: ''
            }));
            dispatch(setEmailIntegrationInstructions(''));
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(setIsIntegrationInstructionsLoadingState(false));
        }
    };

export const getTestPreviewHtmlAction = (productCardTag: string, layoutSettings: LayoutSettings): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { websitesState: { selectedWebsite: { siteId } } } = getState();
            const body: PreviewHtmlRequestType = {
                productCardTag,
                layoutSettings: {
                    ...layoutSettings
                }
            };
            await dispatch(setIsTestPreviewLoadingState(true));
            const response = await getPreviewHtml(siteId, body);
            if (response.status === 200) {
                dispatch(setTestPreviewHtml(response.data));
            }
        }
        catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            await dispatch(setIsTestPreviewLoadingState(false));
        }
    };

export const getDisplayProductCardTags = (productCardTags: ProductCardTag[], selectedProductCardTag: string): ProductCardTag[] => {
    const isSelectedTagIncluded = productCardTags.some((tag) => tag.templateName === selectedProductCardTag);
    if (!isSelectedTagIncluded && selectedProductCardTag) {
        return [
            {
                templateName: selectedProductCardTag,
                displayLabel: selectedProductCardTag,
                integrationType: '',
                isGlobal: false
            }
        ];
    }
    return productCardTags;
};

export const publishProfileUpdatedAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            await publishProfileUpdated(siteId);
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
