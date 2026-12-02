import { AppThunk } from '@/store';
import { getWindowItem } from '@/store/windowStore';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import { Product, SearchProducts } from '@/models/SearchProducts';
import { setIsRedirectsAction } from '@/store/campaign-editor/action';
import SearchConfigurationName from '@/enums/search-configuration-name';
import { AddedProducts, Boost, Campaign, Content, RemoveProducts } from '@/models/Campaign';
import { shiftPinProductsToHandleSearchAPIBehavior } from '@/store/campaign-editor/helper-action';
import { setChildCampaignEditorFormState, setParentCampaignEditorFormState, setCurrentPageData, setTillPageData, setMissingData, setProductListLoadingState } from '@/store/campaign-editor/slice';
import { setSearchProductDetailsMapAction, setSearchProductListAction, setSearchProductListLoadingAction, getPreviewProductListAction, getSearchProductDetailsAction, getSearchProductListAction } from '@/store/campaign-search-products/action';

export const setCurrentPageDataAction = (currentPage: number): AppThunk => {
    return async (dispatch) => {
        dispatch(setCurrentPageData(currentPage));
        dispatch(fetchRuntimeSearchAttributesAction(currentPage));
    };
};

export const setTillPageDataAction = (tillPage: number): AppThunk => {
    return async (dispatch) => {
        dispatch(setTillPageData(tillPage));
        dispatch(fetchProductListAction());
    };
};

export const fetchPreviewProductListAction = (shouldRestartFromFirstPage = false): AppThunk => {
    return async (dispatch, getState) => {
        try {
            const {
                campaignEditorState: {
                    experimentLiveState,
                    activeSearchContext,
                    currentCampaignIndex,
                    parentCampaignEditorState,
                    childCampaignEditorFormState,
                },
                fieldSortsState: {
                    fieldSorts
                },
                fieldsState: {
                    fieldMapByKeyId
                },
                searchConfigurationsState: {
                    searchConfigurations
                }
            } = getState();

            const isHybridSearch = Number(searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_ENABLED]?.value) ? true : false;
            const previewProductList = getWindowItem('campaign-previewProductList');
            const currentCampaign = experimentLiveState !== 'EMPTY'
                ? childCampaignEditorFormState[currentCampaignIndex]
                : parentCampaignEditorState;

            //Triggers is used for search/category trigger-type
            //Contexts is used only for landing-page scenario
            const { triggers, contexts, triggerType, pinShift } = parentCampaignEditorState;

            const triggerQuery = triggers[activeSearchContext]?.data.queries?.[0]?.value ?? '';
            const contextQuery = contexts[activeSearchContext]?.data?.queries?.[0]?.query ?? '';
            const query = triggerQuery || contextQuery;

            const triggerFilters = triggers[activeSearchContext]?.data?.filters ?? [];
            const contextFilters = contexts[activeSearchContext]?.data?.filters ?? [];
            const filters = triggerFilters || contextFilters;
            const page = shouldRestartFromFirstPage ? 1 : previewProductList?.pagination.nextPage || 1;

            const fields = [
                ...(currentCampaign?.boosts || []),
                ...(currentCampaign?.slots || []).flatMap(slot => [...(slot.boosts || [])])
            ].reduce((acc: string[], cur: Boost) => {
                acc.push(cur.field);
                return acc;
            }, ['id', 'uid', 'sku', 'name', 'price', 'groupId', 'sku', 'thumbnailImageUrl', 'variants', 'parentImageUrl', 'matchedImageUrl']);

            if (fieldSorts?.[0]?.fieldId && fieldMapByKeyId[fieldSorts[0].fieldId])
                fields.push(fieldMapByKeyId[fieldSorts[0].fieldId].key);

            const searchQueryParams = {
                q: query,
                filters,
                page: page,
                isHybridSearch,
                resultsPerPage: 100,
                includeBoostMatches: true,
                ...(triggerType === CampaignTriggerType.LANDING && !query.length && !filters.length
                    ? { tag: triggers[activeSearchContext]?.data?.tags[0]?.tag || 'xdoesnotmatchx' } : {})
            };

            const { addedProducts, slots } = shiftPinProductsToHandleSearchAPIBehavior(currentCampaign?.contents, currentCampaign?.addedProducts, currentCampaign?.slots);

            const searchBody = {
                fields: fields,
                merchandising: {
                    unpinningRules: currentCampaign.unpinningRules,
                    pins: addedProducts || [],
                    remove: currentCampaign?.removedProducts?.map(p => p.code) || [],
                    pinShift: pinShift,
                    boosts: currentCampaign?.boosts
                        ?.reduce((acc: Boost[], boost: Boost) =>
                            boost.operator === 'contains' && (boost.operand === '' || acc.filter(b => b.operator === 'contains').length >= 2)
                                ? acc : [...acc, boost]
                            , []).map((boost: Boost) => ({
                                field: boost.field,
                                ...(boost.operator !== ''
                                    ? {
                                        operator: boost.operator,
                                        operand: boost.operand,
                                    }
                                    : {
                                        direction: boost.direction,
                                    }),
                            })) || [],
                    slots: slots?.map((slot) => ({
                        ...slot,
                        boosts: slot.boosts?.filter(boost => boost.operator !== 'contains')
                            .map((boost: Boost) => ({
                                field: boost.field,
                                ...(boost.operator !== ''
                                    ? {
                                        operator: boost.operator,
                                        operand: boost.operand,
                                    }
                                    : {
                                        direction: boost.direction,
                                    }),
                            })),
                    })),
                    triggerType: triggerType === CampaignTriggerType.LANDING && searchQueryParams.q.length > 0
                        ? CampaignTriggerType.SEARCH
                        : triggerType,
                },
            };

            await dispatch(getPreviewProductListAction(searchQueryParams, searchBody));
        }
        catch (error) {
            throw error;
        }
    };
};

export const fetchProductListAction = (shouldResetProductDetails = false): AppThunk => {
    return async (dispatch, getState) => {
        const {
            campaignEditorState: {
                experimentLiveState,
                activeSearchContext,
                currentCampaignIndex,
                parentCampaignEditorState,
                childCampaignEditorFormState,
                tillPage
            },
            searchConfigurationsState: {
                searchConfigurations
            }
        } = getState();

        const isHybridSearch = Number(searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_ENABLED]?.value) ? true : false;
        dispatch(setProductListLoadingStateAction(true));
        const currentCampaign = experimentLiveState !== 'EMPTY'
            ? childCampaignEditorFormState[currentCampaignIndex]
            : parentCampaignEditorState;

        const { triggers, contexts, triggerType } = parentCampaignEditorState;

        const triggerQuery = triggers[activeSearchContext]?.data.queries?.[0]?.value ?? '';
        const contextQuery = contexts[activeSearchContext]?.data?.queries?.[0]?.query ?? '';
        const query = triggerQuery || contextQuery;

        const triggerFilters = triggers[activeSearchContext]?.data?.filters ?? [];
        const contextFilters = contexts[activeSearchContext]?.data?.filters ?? [];
        const filters = triggerFilters.length > 0 ? triggerFilters : contextFilters;

        const maxPosition = Math.max(
            ...currentCampaign?.addedProducts?.map(p => p.position),
            (tillPage || 1) * 100
        ) + 200;

        const searchQueryParams = {
            q: query,
            filters,
            page: 1,
            isHybridSearch,
            resultsPerPage: maxPosition,
            includeBoostMatches: true,
            ...(triggerType === CampaignTriggerType.LANDING && !query.length && !filters.length
                ? { tag: 'xdoesnotmatchx' } : {})
        };

        const { addedProducts, slots } = shiftPinProductsToHandleSearchAPIBehavior(currentCampaign?.contents, currentCampaign?.addedProducts, currentCampaign?.slots);

        const searchBody = {
            fields: ['groupId'],
            merchandising: {
                pins: addedProducts,
                unpinningRules: [],
                remove: currentCampaign?.removedProducts?.map(p => p.code) || [],
                content: {
                    inline: currentCampaign?.contents
                        ?.filter(c => c.placement === 'inline')
                        ?.map(c => ({
                            value: '<div data-banner-id=\"preview-banner\">Test</div>',
                            config: {
                                position: {
                                    index: c.config.inlineIndex,
                                    ...(c.config.slotIndex !== undefined ? { slotIndex: c.config.slotIndex } : {})
                                }
                            },
                        }))
                },
                boosts: currentCampaign?.boosts
                    ?.reduce((acc: Boost[], boost: Boost) =>
                        boost.operator === 'contains' && (boost.operand === '' || acc.filter(b => b.operator === 'contains').length >= 2)
                            ? acc : [...acc, boost]
                        , []).map((boost: Boost) => ({
                            field: boost.field,
                            ...(boost.operator !== ''
                                ? {
                                    operator: boost.operator,
                                    operand: boost.operand,
                                }
                                : {
                                    direction: boost.direction,
                                }),
                        })) || [],
                slots: slots?.map((slot) => ({
                    ...slot,
                    boosts: slot.boosts?.filter(boost => boost.operator !== 'contains')
                        .map((boost: Boost) => ({
                            field: boost.field,
                            ...(boost.operator !== ''
                                ? {
                                    operator: boost.operator,
                                    operand: boost.operand,
                                }
                                : {
                                    direction: boost.direction,
                                }),
                        })),
                })),
                triggerType: triggerType === CampaignTriggerType.LANDING && searchQueryParams.q.length > 0
                    ? CampaignTriggerType.SEARCH
                    : triggerType,
            },
        };

        const searchedProducts = await dispatch(getSearchProductListAction(searchQueryParams, searchBody));

        // getSearchProductListAction returns {} after it has shown the error. Keep the last good list and pins
        // instead of writing it: reconcile would strip every pin, and a late failure would overwrite a newer result.
        if (!searchedProducts.results) {
            dispatch(setProductListLoadingStateAction(false));
            dispatch(setSearchProductListLoadingAction(false));
            return;
        }

        dispatch(setSearchProductListAction(searchedProducts));
        await dispatch(fetchProductDetailsAction(shouldResetProductDetails));
        dispatch(reconcileCampaignPinsAction(searchedProducts));
        dispatch(setIsRedirectsAction(!!searchedProducts.merchandising?.redirect?.length));
        dispatch(setProductListLoadingStateAction(false));
        dispatch(setSearchProductListLoadingAction(false));

        // Non-blocking call to fetch runtime computed search attributes like knnMatch, variants based on context
        dispatch(fetchRuntimeSearchAttributesAction(shouldResetProductDetails ? 1 : tillPage));
    };
};

export const reconcileCampaignPinsAction = ({ results, merchandising }: SearchProducts): AppThunk => {
    return async (dispatch, getState) => {
        const {
            campaignEditorState: {
                experimentLiveState,
                currentCampaignIndex,
                parentCampaignEditorState,
                childCampaignEditorFormState,
            },
        } = getState();

        const searchProductDetailsMap = getWindowItem('campaign-searchProductDetailsMap');

        const currentCampaign = experimentLiveState !== 'EMPTY'
            ? childCampaignEditorFormState[currentCampaignIndex]
            : parentCampaignEditorState;

        const missingPins: number[] = [];
        const searchResultPositionMap = new Map<string, number>();
        const addedProductsSet = new Set(merchandising?.elevated || []);
        results?.forEach((product: Product, index: number) => searchResultPositionMap.set(product.groupId, index));

        const updatedAddedProducts = currentCampaign.addedProducts
            .filter((p: AddedProducts) => {
                const isExist = addedProductsSet.has(p.code) || (searchResultPositionMap?.get(p.code) || -1) >= 0;

                if (!isExist) {
                    missingPins.push(p.position);
                    return false;
                }
                return true;
            });

        const updatedRemovedProducts = currentCampaign?.removedProducts?.filter(product => searchProductDetailsMap?.[product.code]) || [];
        const missingRemovedProducts = (currentCampaign?.removedProducts?.length || 0) - (updatedRemovedProducts?.length || 0);

        if (missingPins.length > 0 || missingRemovedProducts > 0) {
            const updatedAddedProductsSet = new Set(updatedAddedProducts.map((p: AddedProducts) => p.code));
            const updatedAddedProductIdsToSlotIndexMap = { ...currentCampaign.addedProductIdsToSlotIndexMap };

            for (const code in updatedAddedProductIdsToSlotIndexMap) {
                if (!updatedAddedProductsSet.has(code)) {
                    delete updatedAddedProductIdsToSlotIndexMap[code];
                }
            }

            const updatedRemovedProductsSet = new Set(updatedRemovedProducts.map((p: RemoveProducts) => p.code));
            const updatedRemovedProductIdsMap = { ...currentCampaign.removedProductIdsMap };

            for (const code in updatedRemovedProductIdsMap) {
                if (!updatedRemovedProductsSet.has(code)) {
                    delete updatedRemovedProductIdsMap[code];
                }
            }

            if (experimentLiveState !== 'EMPTY') {
                dispatch(setChildCampaignEditorFormState({
                    ...childCampaignEditorFormState[currentCampaignIndex],
                    addedProducts: updatedAddedProducts,
                    addedProductIdsToSlotIndexMap: updatedAddedProductIdsToSlotIndexMap,
                    removedProducts: updatedRemovedProducts,
                    removedProductIdsMap: updatedRemovedProductIdsMap
                }));
            }
            else {
                dispatch(setParentCampaignEditorFormState({
                    ...parentCampaignEditorState,
                    addedProducts: updatedAddedProducts,
                    addedProductIdsToSlotIndexMap: updatedAddedProductIdsToSlotIndexMap,
                    removedProducts: updatedRemovedProducts,
                    removedProductIdsMap: updatedRemovedProductIdsMap
                }));
            }
        }

        dispatch(setMissingData({
            pinProducts: missingPins,
            removedProducts: missingRemovedProducts
        }));
    };
};

export const fetchProductDetailsAction = (shouldResetProductDetails = false): AppThunk => {
    return async (dispatch, getState) => {
        const {
            campaignSearchProductsState: {
                searchProductIds,
            },
            campaignEditorState: {
                parentCampaignEditorState,
                childCampaignEditorFormState,
                currentCampaignIndex,
                experimentLiveState,
                tillPage
            }
        } = getState();

        const { boosts, removedProductIdsMap } = experimentLiveState !== 'EMPTY'
            ? childCampaignEditorFormState[currentCampaignIndex]
            : parentCampaignEditorState;

        const productsToFetch = searchProductIds.slice(0, tillPage * 100);
        const searchProductDetailsMap = shouldResetProductDetails ? {} : getWindowItem('campaign-searchProductDetailsMap');
        const productsToFetchFiltered = [
            ...productsToFetch,
            ...Object.keys(removedProductIdsMap)
        ].filter(id => !searchProductDetailsMap?.[id]);

        const sort = boosts?.reduce((acc: Boost[], boost: Boost) =>
            boost.operator === 'contains' && (boost.operand === '' || acc.filter(b => b.operator === 'contains').length >= 2)
                ? acc : [...acc, boost]
            , []).map((boost: Boost) => ({
                field: boost.field,
                ...(boost.operator !== ''
                    ? {
                        operator: boost.operator,
                        operand: boost.operand,
                    }
                    : {
                        direction: boost.direction,
                    }),
            })) || [];

        if (productsToFetchFiltered.length > 0) {
            await dispatch(getSearchProductDetailsAction(productsToFetchFiltered, sort));
        }
    };
};

export const fetchRuntimeSearchAttributesAction = (page: number): AppThunk => {
    return async (dispatch, getState) => {
        try {
            const {
                campaignEditorState: {
                    experimentLiveState,
                    activeSearchContext,
                    currentCampaignIndex,
                    parentCampaignEditorState,
                    childCampaignEditorFormState,
                },
                searchConfigurationsState: {
                    searchConfigurations
                },
                fieldSortsState: {
                    fieldSorts
                },
                fieldsState: {
                    fieldMapByKeyId
                }
            } = getState();

            const isHybridSearch = Number(searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_ENABLED]?.value) ? true : false;
            const currentCampaign = experimentLiveState !== 'EMPTY'
                ? childCampaignEditorFormState[currentCampaignIndex]
                : parentCampaignEditorState;

            const { triggers, contexts, triggerType } = parentCampaignEditorState;

            const triggerQuery = triggers[activeSearchContext]?.data.queries?.[0]?.value ?? '';
            const contextQuery = contexts[activeSearchContext]?.data?.queries?.[0]?.query ?? '';
            const query = triggerQuery || contextQuery;

            const triggerFilters = triggers[activeSearchContext]?.data?.filters ?? [];
            const contextFilters = contexts[activeSearchContext]?.data?.filters ?? [];
            const filters = triggerFilters.length > 0 ? triggerFilters : contextFilters;

            const searchQueryParams = {
                q: query,
                filters,
                page: page || 1,
                isHybridSearch,
                resultsPerPage: 100,
                ...(triggerType === CampaignTriggerType.LANDING && !query.length && !filters.length
                    ? { tag: 'xdoesnotmatchx' } : {})
            };

            const { addedProducts, slots } = shiftPinProductsToHandleSearchAPIBehavior(currentCampaign?.contents, currentCampaign?.addedProducts, currentCampaign?.slots);

            const fields = [
                ...(currentCampaign?.boosts || []),
                ...(currentCampaign?.slots || []).flatMap(slot => [...(slot.boosts || [])])
            ].reduce((acc: string[], cur: Boost) => {
                acc.push(cur.field);
                return acc;
            }, ['id', 'uid', 'sku', 'name', 'price', 'groupId', 'thumbnailImageUrl', 'variants', 'parentImageUrl', 'matchedImageUrl']);

            if (fieldSorts?.[0]?.fieldId && fieldMapByKeyId[fieldSorts[0].fieldId])
                fields.push(fieldMapByKeyId[fieldSorts[0].fieldId].key);

            const searchBody = {
                fields: fields,
                merchandising: {
                    pins: addedProducts,
                    unpinningRules: [],
                    remove: currentCampaign?.removedProducts?.map(p => p.code) || [],
                    content: {
                        inline: currentCampaign?.contents
                            ?.filter(c => c.placement === 'inline')
                            ?.map(c => ({
                                value: '<div data-banner-id=\"preview-banner\">Test</div>',
                                config: {
                                    position: {
                                        index: c.config.inlineIndex,
                                        ...(c.config.slotIndex !== undefined ? { slotIndex: c.config.slotIndex } : {})
                                    }
                                },
                            }))
                    },
                    boosts: currentCampaign?.boosts
                        ?.reduce((acc: Boost[], boost: Boost) =>
                            boost.operator === 'contains' && (boost.operand === '' || acc.filter(b => b.operator === 'contains').length >= 2)
                                ? acc : [...acc, boost]
                            , []).map((boost: Boost) => ({
                                field: boost.field,
                                ...(boost.operator !== ''
                                    ? {
                                        operator: boost.operator,
                                        operand: boost.operand,
                                    }
                                    : {
                                        direction: boost.direction,
                                    }),
                            })) || [],
                    slots: slots?.map((slot) => ({
                        ...slot,
                        boosts: slot.boosts?.filter(boost => boost.operator !== 'contains')
                            .map((boost: Boost) => ({
                                field: boost.field,
                                ...(boost.operator !== ''
                                    ? {
                                        operator: boost.operator,
                                        operand: boost.operand,
                                    }
                                    : {
                                        direction: boost.direction,
                                    }),
                            })),
                    })),
                    triggerType: triggerType === CampaignTriggerType.LANDING && searchQueryParams.q.length > 0
                        ? CampaignTriggerType.SEARCH
                        : triggerType,
                },
            };

            const response = await dispatch(getSearchProductListAction(searchQueryParams, searchBody));

            const runtimeSearchAttributes = response.results
                .reduce((acc: Record<string, Product>, item: Product) => {
                    acc[item.groupId] = item;
                    return acc;
                }, {});

            const searchProductDetailsMap = getWindowItem('campaign-searchProductDetailsMap') || {};
            const updatedSearchProductDetailsMap = { ...searchProductDetailsMap };
            Object.entries(runtimeSearchAttributes).forEach(([groupId, product]) => {
                updatedSearchProductDetailsMap[groupId] = {
                    ...updatedSearchProductDetailsMap[groupId],
                    ...product,
                };
            });
            dispatch(setSearchProductDetailsMapAction(updatedSearchProductDetailsMap));
        } catch (error) {
            // eslint-disable-next-line no-console
            console.log(error);
        }
    };
};

export const computeProductListWithInlineBanners = (
    page: number,
    searchProductIds: string[],
    addedProducts: AddedProducts[],
    addedProductIdsToSlotIndexMap: { [id: string]: number },
    removedProductIdsMap: { [id: string]: number },
    contents: Content[],
) => {

    let searchIndex = 0;
    const baseProductList: Array<string | Campaign['contents'][0]> = new Array(
        Math.max(...addedProducts?.map(p => p.position), (page || 1) * 100)
    ).fill(null);

    const inlineBanners = contents
        .filter(content => content.placement === 'inline')
        .sort((a, b) => a.config.inlineIndex - b.config.inlineIndex);

    inlineBanners.forEach(banner => {
        if (banner.config.inlineIndex < baseProductList.length) {
            baseProductList[banner.config.inlineIndex] = banner;
        }
    });

    addedProducts.forEach(({ code, position }) => baseProductList[position] = code);

    const unpinnedMerchProducts = searchProductIds.filter(id => !(id in removedProductIdsMap) && !(id in addedProductIdsToSlotIndexMap));
    for (let i = 0; i < baseProductList.length; i++) {
        if (baseProductList[i] === null && searchIndex < unpinnedMerchProducts.length) {
            baseProductList[i] = unpinnedMerchProducts[searchIndex++];
        }
    }

    return baseProductList
        .filter(i => i !== null && i !== undefined);
};

export const setProductListLoadingStateAction = (loading: boolean): AppThunk => {
    return (dispatch) => {
        dispatch(setProductListLoadingState(loading));
    };
};

