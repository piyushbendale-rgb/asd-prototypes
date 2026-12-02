import { AppThunk } from '@/store';
import { emitEvent } from '@/hooks/useEventBus';
import { Product } from '@/models/SearchProducts';
import { PinType, UnpinBehavior } from '@/enums/pinning';
import { AddedProducts, Campaign, Slots } from '@/models/Campaign';
import { handleErrorAction } from '@/store/responseHandling/action';
import { prepareUiLockState } from '@/store/campaign-editor/helper-action';
import { deleteWindowItem, getWindowItem, setWindowItem } from '@/store/windowStore';
import { getUnpinningRulesProductsAction } from '@/store/campaign-search-products/action';
import { computeProductListWithInlineBanners, fetchPreviewProductListAction } from '@/store/campaign-editor/product-action';
import { setPreviewBannerState, setPreviewCampaignState, setUILockState, setUILockTypeState } from '@/store/campaign-editor/slice';
import { setChildCampaignEditorFormAction, setDefaultUILockStateModeAction, setParentCampaignEditorFormStateAction } from '@/store/campaign-editor/action';

const setProductAtPosition = (addedProducts: AddedProducts[], bannerPositions: Set<number>, productID: string, position: number, slotPositionMap?: Record<number, number>, slots?: Slots[]) => {
    try {
        const result = [...addedProducts];
        const slotIndex = slotPositionMap?.[position] !== undefined && slots?.[slotPositionMap?.[position]]
            ? slots?.[slotPositionMap?.[position]]?.index : undefined;
        const insertIndex = result.findIndex(p => p.position >= position);
        const finalIndex = insertIndex === -1 ? result.length : insertIndex;

        let finalPosition = position;
        while (bannerPositions.has(finalPosition)) {
            finalPosition++;
        }

        const newProduct = {
            id: productID,
            code: productID,
            position: finalPosition,
            ...(slotIndex !== undefined ? { slotIndex } : {})
        };

        result.splice(finalIndex, 0, newProduct);

        for (let i = 1; i < result.length; i++) {
            if (result[i].position === result[i - 1].position) {
                let updatedPosition = result[i - 1].position + 1;
                while (bannerPositions.has(updatedPosition)) {
                    updatedPosition++;
                }

                const updatedSlotIndex = slotPositionMap?.[updatedPosition] !== undefined && slots?.[slotPositionMap?.[updatedPosition]]
                    ? slots?.[slotPositionMap?.[updatedPosition]]?.index : undefined;

                result[i] = {
                    id: result[i].id,
                    code: result[i].code,
                    position: updatedPosition,
                    ...(updatedSlotIndex !== undefined ? { slotIndex: updatedSlotIndex } : {}),
                };
            }
        }

        return result;
    }
    catch (error) {
        throw error;
    }
};

const unsetProductAtPosition = (addedProducts: AddedProducts[], bannerPositions: Set<number>, unpinType: string, productID: string, slotPositionMap?: Record<number, number>, slots?: Slots[]) => {
    try {
        const result = [...addedProducts];
        const productIndex = result.findIndex(p => p.code === productID);
        if (productIndex === -1) return result;

        result.splice(productIndex, 1);

        if (unpinType === 'shift') {
            const removedPosition = addedProducts[productIndex].position;
            let expectedPosition = removedPosition;

            for (let i = productIndex; i < result.length; i++) {
                let nextExpectedPosition = expectedPosition + 1;
                while (bannerPositions.has(nextExpectedPosition)) {
                    nextExpectedPosition++;
                }

                if (result[i].position !== nextExpectedPosition) {
                    break;
                }

                let updatedPosition = expectedPosition;
                while (bannerPositions.has(updatedPosition)) {
                    updatedPosition--;
                }

                const updatedSlotIndex =
                    slotPositionMap?.[updatedPosition] !== undefined &&
                        slots?.[slotPositionMap?.[updatedPosition]]
                        ? slots[slotPositionMap[updatedPosition]].index
                        : undefined;

                result[i] = {
                    id: result[i].id,
                    code: result[i].code,
                    position: updatedPosition,
                    ...(updatedSlotIndex !== undefined ? { slotIndex: updatedSlotIndex } : {}),
                };

                // Move to the original position of the product we just shifted
                expectedPosition = nextExpectedPosition;
            }
        }

        return result;
    }
    catch (error) {
        throw error;
    }
};

export const pinProductAction = (pinToPosition: PinType, productToPin: Product, productIndex: number): AppThunk => {
    return (dispatch, getState) => {
        try {
            const {
                campaignSearchProductsState: {
                    searchProductIds
                },
                campaignEditorState: {
                    parentCampaignEditorState,
                    childCampaignEditorFormState,
                    currentCampaignIndex,
                    experimentLiveState,
                    tillPage
                }
            } = getState();
            const searchProductDetailsMap = getWindowItem('campaign-searchProductDetailsMap');

            const currentCampaign = experimentLiveState !== 'EMPTY'
                ? childCampaignEditorFormState[currentCampaignIndex]
                : parentCampaignEditorState;
            const { pinShift } = parentCampaignEditorState;
            const { addedProducts, addedProductIdsToSlotIndexMap, removedProducts, removedProductIdsMap, contents, cursor, slotPositionMap, slots } = currentCampaign;

            const updatedRemovedProductIdsMap = { ...removedProductIdsMap };
            delete updatedRemovedProductIdsMap[productToPin.groupId];

            const elevatedProductUIDs = new Set(addedProducts.map(p => p.code));
            const bannerPositions = new Set(contents
                .filter(content => content.placement === 'inline')
                .map(b => b.config.inlineIndex));
            const unpinType = pinShift ? UnpinBehavior.UNPIN_BY_SHIFT : UnpinBehavior.UNPIN_BY_AUTOFILL;

            let updatedAddedProducts: AddedProducts[] = [...addedProducts], updatedCursor: number = 0;

            switch (pinToPosition) {
                case PinType.PIN_TYPE_CURSOR:
                    updatedAddedProducts = setProductAtPosition(
                        updatedAddedProducts,
                        bannerPositions,
                        productToPin.groupId,
                        cursor,
                        slotPositionMap,
                        slots
                    );
                    break;

                case PinType.PIN_TYPE_HERE:
                    updatedAddedProducts = setProductAtPosition(
                        updatedAddedProducts,
                        bannerPositions,
                        productToPin.groupId,
                        productIndex,
                        slotPositionMap,
                        slots
                    );
                    break;

                case PinType.PIN_TYPE_TOP:
                    updatedAddedProducts = setProductAtPosition(
                        updatedAddedProducts,
                        bannerPositions,
                        productToPin.groupId,
                        0,
                        slotPositionMap,
                        slots
                    );
                    break;

                case PinType.PIN_BY_DRAG:
                    updatedAddedProducts = unsetProductAtPosition(
                        updatedAddedProducts,
                        bannerPositions,
                        unpinType,
                        productToPin.groupId,
                        slotPositionMap,
                        slots
                    );
                    updatedAddedProducts = setProductAtPosition(
                        updatedAddedProducts,
                        bannerPositions,
                        productToPin.groupId,
                        productIndex,
                        slotPositionMap,
                        slots
                    );
                    break;

                case PinType.PIN_BY_DOUBLE_CLICK:
                    updatedAddedProducts = unsetProductAtPosition(
                        updatedAddedProducts,
                        bannerPositions,
                        unpinType,
                        productToPin.groupId,
                        slotPositionMap,
                        slots
                    );
                    updatedAddedProducts = setProductAtPosition(
                        updatedAddedProducts,
                        bannerPositions,
                        productToPin.groupId,
                        cursor,
                        slotPositionMap,
                        slots
                    );
                    break;

                case PinType.PIN_TYPE_TILL_HERE:
                    const newPinnedProducts: AddedProducts[] = [];

                    const productListWithBanners = computeProductListWithInlineBanners(
                        tillPage,
                        searchProductIds,
                        addedProducts,
                        addedProductIdsToSlotIndexMap,
                        updatedRemovedProductIdsMap,
                        contents
                    );

                    for (let i = 0; i <= productIndex; i++) {
                        const item = productListWithBanners[i];
                        const updatedSlotIndex = slotPositionMap?.[i] !== undefined && slots?.[slotPositionMap?.[i]]
                            ? slots?.[slotPositionMap?.[i]]?.index : undefined;

                        if (typeof item !== 'string') continue;

                        if (!elevatedProductUIDs.has(item)) {
                            newPinnedProducts.push({
                                id: item,
                                position: i,
                                code: item,
                                ...(updatedSlotIndex !== undefined ? { slotIndex: updatedSlotIndex } : {}),
                            });
                        }
                    }

                    updatedAddedProducts = [
                        ...updatedAddedProducts,
                        ...newPinnedProducts
                    ].sort((a, b) => a.position - b.position);
                    break;
            }

            const updatedProductsMap = {} as { [id: string]: Product };
            updatedAddedProducts.forEach(p => {
                const product = productToPin.groupId === p.code
                    ? productToPin
                    : searchProductDetailsMap?.[p.code];

                if (product) {
                    updatedProductsMap[p.code] = product;
                }
            });
            setWindowItem('campaign-searchProductDetailsMap', {
                ...(searchProductDetailsMap || {}),
                ...updatedProductsMap
            });

            const updatedAddedProductIdsToSlotIndexMap = {} as { [id: string]: number };
            updatedAddedProducts.forEach(p => {
                updatedAddedProductIdsToSlotIndexMap[p.code] = slotPositionMap?.[p.position] ?? -1;
            });

            const updatedProductListWithBanners = computeProductListWithInlineBanners(
                tillPage,
                searchProductIds,
                updatedAddedProducts,
                updatedAddedProductIdsToSlotIndexMap,
                updatedRemovedProductIdsMap,
                contents
            );

            updatedCursor = updatedProductListWithBanners
                .findIndex(item => typeof item === 'string' && item === productToPin.groupId) + 1;

            if (experimentLiveState !== 'EMPTY') {
                dispatch(setChildCampaignEditorFormAction('ADDED_PRODUCTS', {
                    addedProductIdsToSlotIndexMap: updatedAddedProductIdsToSlotIndexMap,
                    addedProducts: updatedAddedProducts,
                    removedProducts: removedProducts.filter(p => p.code !== productToPin.groupId),
                    removedProductIdsMap: updatedRemovedProductIdsMap,
                    cursor: updatedCursor
                }));
            } else {
                dispatch(setParentCampaignEditorFormStateAction('ADDED_PRODUCTS', {
                    addedProductIdsToSlotIndexMap: updatedAddedProductIdsToSlotIndexMap,
                    addedProducts: updatedAddedProducts,
                    removedProducts: removedProducts.filter(p => p.code !== productToPin.groupId),
                    removedProductIdsMap: updatedRemovedProductIdsMap,
                    cursor: updatedCursor
                }));
            }

            dispatch(getUnpinningRulesProductsAction(updatedAddedProducts, currentCampaign.unpinningRules));
            emitEvent('SYNC_PRODUCTS');
        }
        catch (error) {
            throw error;
        }
    };
};

export const bulkImportProductAction = (productsToPromote: Product[]): AppThunk => {
    return (dispatch, getState) => {
        try {
            const {
                campaignEditorState: {
                    parentCampaignEditorState,
                    childCampaignEditorFormState,
                    currentCampaignIndex,
                    experimentLiveState
                }
            } = getState();

            const currentCampaign = experimentLiveState !== 'EMPTY'
                ? childCampaignEditorFormState[currentCampaignIndex]
                : parentCampaignEditorState;
            const { addedProducts, removedProductIdsMap, contents } = currentCampaign;
            const bannerPositions = new Set(contents
                .filter(content => content.placement === 'inline')
                .map(b => b.config.inlineIndex));
            const filteredProducts = productsToPromote.filter(p => !removedProductIdsMap[p.groupId]);
            const filteredProductsMap = filteredProducts.reduce((acc, prd) => {
                acc[prd.groupId] = prd;
                return acc;
            }, {} as { [id: string]: Product });


            let updatedAddedProducts: AddedProducts[] = [...addedProducts.filter(p => !filteredProductsMap[p.code])];
            filteredProducts.forEach((p, index) => {
                updatedAddedProducts = setProductAtPosition(updatedAddedProducts, bannerPositions, p.groupId, index);
            });

            if (updatedAddedProducts.length > 10000) {
                const err = new Error('Added products limit exceeded');
                return dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
            };

            const searchProductDetailsMap = getWindowItem('campaign-searchProductDetailsMap');
            setWindowItem('campaign-searchProductDetailsMap', {
                ...(searchProductDetailsMap || {}),
                ...filteredProductsMap
            });

            const updatedAddedProductIdsToSlotIndexMap = {} as { [id: string]: number };
            updatedAddedProducts.forEach(p => {
                updatedAddedProductIdsToSlotIndexMap[p.code] = -1;
            });

            if (experimentLiveState !== 'EMPTY') {
                dispatch(setChildCampaignEditorFormAction('ADDED_PRODUCTS', {
                    ...currentCampaign,
                    addedProductIdsToSlotIndexMap: updatedAddedProductIdsToSlotIndexMap,
                    addedProducts: updatedAddedProducts,
                    cursor: filteredProducts.length
                }));
            } else {
                dispatch(setParentCampaignEditorFormStateAction('ADDED_PRODUCTS', {
                    addedProductIdsToSlotIndexMap: updatedAddedProductIdsToSlotIndexMap,
                    addedProducts: updatedAddedProducts,
                    cursor: filteredProducts.length
                }));
            }
            deleteWindowItem('campaign-bulkImportProductList');
        }
        catch (error) {
            throw error;
        }
    };
};

export const unpinAllProductsAction = (): AppThunk => {
    return (dispatch, getState) => {
        try {
            const {
                campaignEditorState: {
                    experimentLiveState
                }
            } = getState();

            if (experimentLiveState !== 'EMPTY') {
                dispatch(setChildCampaignEditorFormAction('ADDED_PRODUCTS', {
                    addedProductIdsToSlotIndexMap: {},
                    addedProducts: [],
                    cursor: 0
                }));
            } else {
                dispatch(setParentCampaignEditorFormStateAction('ADDED_PRODUCTS', {
                    addedProductIdsToSlotIndexMap: {},
                    addedProducts: [],
                    cursor: 0
                }));
            }
            emitEvent('SYNC_PRODUCTS');
        }
        catch (error) {
            throw error;
        }
    };
};

export const unpinProductAction = (productToUnpromote: Product): AppThunk => {
    return (dispatch, getState) => {
        try {
            const {
                campaignEditorState: {
                    parentCampaignEditorState,
                    childCampaignEditorFormState,
                    currentCampaignIndex,
                    experimentLiveState
                }
            } = getState();

            const currentCampaign = experimentLiveState !== 'EMPTY'
                ? childCampaignEditorFormState[currentCampaignIndex]
                : parentCampaignEditorState;
            const { pinShift } = parentCampaignEditorState;
            const { contents, addedProductIdsToSlotIndexMap, addedProducts, slotPositionMap, slots } = currentCampaign;

            let updatedAddedProducts: AddedProducts[] = [...addedProducts];

            const unpinType = pinShift ? UnpinBehavior.UNPIN_BY_SHIFT : UnpinBehavior.UNPIN_BY_AUTOFILL;
            const bannerPositions = new Set(contents
                .filter(content => content.placement === 'inline')
                .map(b => b.config.inlineIndex));

            updatedAddedProducts = unsetProductAtPosition(
                updatedAddedProducts,
                bannerPositions,
                unpinType,
                productToUnpromote.groupId,
                slotPositionMap,
                slots
            );

            const { [productToUnpromote.groupId]: _, ...updatedAddedProductIdsToSlotIndexMap } = addedProductIdsToSlotIndexMap;

            if (experimentLiveState !== 'EMPTY') {
                dispatch(setChildCampaignEditorFormAction('ADDED_PRODUCTS', {
                    addedProductIdsToSlotIndexMap: updatedAddedProductIdsToSlotIndexMap,
                    addedProducts: updatedAddedProducts
                }));
            } else {
                dispatch(setParentCampaignEditorFormStateAction('ADDED_PRODUCTS', {
                    addedProductIdsToSlotIndexMap: updatedAddedProductIdsToSlotIndexMap,
                    addedProducts: updatedAddedProducts
                }));
            }
            emitEvent('SYNC_PRODUCTS');
        }
        catch (error) {
            throw error;
        }
    };
};

export const removeProductAction = (productToRemove: Product): AppThunk => {
    return (dispatch, getState) => {
        try {
            const {
                campaignEditorState: {
                    parentCampaignEditorState,
                    childCampaignEditorFormState,
                    currentCampaignIndex,
                    experimentLiveState,
                }
            } = getState();

            const currentCampaign = experimentLiveState !== 'EMPTY'
                ? childCampaignEditorFormState[currentCampaignIndex]
                : parentCampaignEditorState;
            const { pinShift } = parentCampaignEditorState;
            const { contents, removedProducts, removedProductIdsMap, addedProductIdsToSlotIndexMap, addedProducts, slotPositionMap, slots } = currentCampaign;

            let updatedAddedProducts: AddedProducts[] = [...addedProducts];
            const updatedAddedProductIdsToSlotIndexMap = { ...addedProductIdsToSlotIndexMap };
            const productPosition = updatedAddedProducts.find(p => p.code === productToRemove.groupId)?.position ?? -1;

            if (productPosition >= 0) {
                const unpinType = pinShift ? UnpinBehavior.UNPIN_BY_SHIFT : UnpinBehavior.UNPIN_BY_AUTOFILL;
                const bannerPositions = new Set(contents
                    .filter(content => content.placement === 'inline')
                    .map(b => b.config.inlineIndex));

                updatedAddedProducts = unsetProductAtPosition(
                    updatedAddedProducts,
                    bannerPositions,
                    unpinType,
                    productToRemove.groupId,
                    slotPositionMap,
                    slots
                );

                delete updatedAddedProductIdsToSlotIndexMap[productToRemove.groupId];
            }

            const updatedRemovedProducts = [...removedProducts, { code: productToRemove.groupId }];
            const updatedRemovedProductIdsMap = { ...removedProductIdsMap, [productToRemove.groupId]: -1 };

            setWindowItem('campaign-searchProductDetailsMap', {
                ...(getWindowItem('campaign-searchProductDetailsMap') || {}),
                [productToRemove.groupId]: productToRemove
            });

            if (experimentLiveState !== 'EMPTY') {
                dispatch(setChildCampaignEditorFormAction('REMOVED_PRODUCTS', {
                    addedProductIdsToSlotIndexMap: updatedAddedProductIdsToSlotIndexMap,
                    addedProducts: updatedAddedProducts,
                    removedProducts: updatedRemovedProducts,
                    removedProductIdsMap: updatedRemovedProductIdsMap
                }));
            } else {
                dispatch(setParentCampaignEditorFormStateAction('REMOVED_PRODUCTS', {
                    addedProductIdsToSlotIndexMap: updatedAddedProductIdsToSlotIndexMap,
                    addedProducts: updatedAddedProducts,
                    removedProducts: updatedRemovedProducts,
                    removedProductIdsMap: updatedRemovedProductIdsMap
                }));
            }
            emitEvent('SYNC_PRODUCTS');
        }
        catch (error) {
            throw error;
        }
    };
};

export const setCursorAction = (position: number): AppThunk => {
    return (dispatch, getState) => {
        try {
            const {
                campaignEditorState: {
                    experimentLiveState
                }
            } = getState();

            if (experimentLiveState !== 'EMPTY') {
                dispatch(setChildCampaignEditorFormAction('MISCELLANOUS', {
                    cursor: position
                }));
            } else {
                dispatch(setParentCampaignEditorFormStateAction('MISCELLANOUS', {
                    cursor: position
                }));
            }
        }
        catch (error) {
            throw error;
        }
    };
};

export const setDraggableBannerPositionAction = (banner: Campaign['contents'][0], position: number): AppThunk => {
    return (dispatch, getState) => {
        try {
            const {
                campaignEditorState: {
                    parentCampaignEditorState,
                    childCampaignEditorFormState,
                    currentCampaignIndex,
                    experimentLiveState
                }
            } = getState();

            const currentCampaign = experimentLiveState !== 'EMPTY'
                ? childCampaignEditorFormState[currentCampaignIndex]
                : parentCampaignEditorState;

            const { addedProducts, addedProductIdsToSlotIndexMap, contents, slotPositionMap, slots } = currentCampaign;

            const bannerExist = contents.find(c => c.placement === 'inline' && c.config.inlineIndex === position);
            // There is already a banner at the position
            if (bannerExist) return;

            const result = [...addedProducts];
            const updatedAddedProductIdsToSlotIndexMap = { ...addedProductIdsToSlotIndexMap } as { [id: string]: number };
            const matchedAddedProductIndex = addedProducts.findIndex(p => p.position === position);

            const updatedContents = currentCampaign.contents.map(content => {
                if (
                    content.placement === 'inline'
                    && content.config.inlineIndex === banner.config.inlineIndex
                ) {
                    const config = {
                        ...content.config,
                        inlineIndex: position,
                    };

                    // Update slotIndex based on the banner's new inline position.
                    // Remove slotIndex if the banner is no longer inside a slot.
                    if (slotPositionMap?.[position] !== undefined) {
                        config.slotIndex = slotPositionMap[position];
                    } else {
                        delete config.slotIndex;
                    }

                    return {
                        ...content,
                        config,
                    };
                }
                return content;
            });

            const bannerPositions = new Set(updatedContents
                .filter(content => content.placement === 'inline')
                .map(b => b.config.inlineIndex));

            if (matchedAddedProductIndex !== -1) {
                let updatedPosition = position + 1;
                while (bannerPositions.has(updatedPosition)) {
                    updatedPosition++;
                }

                const updatedSlotIndex = slotPositionMap?.[updatedPosition] !== undefined && slots?.[slotPositionMap?.[updatedPosition]]
                    ? slots?.[slotPositionMap?.[updatedPosition]]?.index : undefined;

                result[matchedAddedProductIndex] = {
                    id: result[matchedAddedProductIndex].id,
                    code: result[matchedAddedProductIndex].code,
                    position: updatedPosition,
                    ...(updatedSlotIndex !== undefined ? { slotIndex: updatedSlotIndex } : {}),
                };

                for (let i = 1; i < result.length; i++) {
                    if (result[i].position === result[i - 1].position) {
                        let updatedPosition = result[i - 1].position + 1;
                        while (bannerPositions.has(updatedPosition)) {
                            updatedPosition++;
                        }

                        const updatedSlotIndex = slotPositionMap?.[updatedPosition] !== undefined && slots?.[slotPositionMap?.[updatedPosition]]
                            ? slots?.[slotPositionMap?.[updatedPosition]]?.index : undefined;

                        result[i] = {
                            id: result[i].id,
                            code: result[i].code,
                            position: updatedPosition,
                            ...(updatedSlotIndex !== undefined ? { slotIndex: updatedSlotIndex } : {}),
                        };
                    }
                }

                result.forEach(p => {
                    updatedAddedProductIdsToSlotIndexMap[p.code] = slotPositionMap?.[p.position] ?? -1;
                });
            }

            if (experimentLiveState !== 'EMPTY') {
                dispatch(setChildCampaignEditorFormAction('BANNERS', {
                    addedProducts: result,
                    contents: updatedContents,
                    addedProductIdsToSlotIndexMap: updatedAddedProductIdsToSlotIndexMap,
                    cursor: position + 1,
                }));
            } else {
                dispatch(setParentCampaignEditorFormStateAction('BANNERS', {
                    addedProducts: result,
                    contents: updatedContents,
                    addedProductIdsToSlotIndexMap: updatedAddedProductIdsToSlotIndexMap,
                    cursor: position + 1,
                }));
            }
            emitEvent('SYNC_PRODUCTS');
        }
        catch (error) {
            throw error;
        }
    };
};

export const setPreviewBannerStateAction = (preview: boolean): AppThunk =>
    (dispatch) => dispatch(setPreviewBannerState(preview));

export const setPreviewCampaignStateAction = (preview: boolean): AppThunk =>
    async (dispatch, getState) => {
        const { campaignEditorState: { currentCampaignIndex } } = getState();

        if (preview) {
            dispatch(setUILockState(prepareUiLockState('LOCK_ALL')));
            dispatch(setUILockTypeState('preview'));
            await dispatch(fetchPreviewProductListAction());
        }
        else {
            dispatch(setDefaultUILockStateModeAction(currentCampaignIndex));
            deleteWindowItem('campaign-previewProductList');
        }
        dispatch(setPreviewCampaignState(preview));
    };
