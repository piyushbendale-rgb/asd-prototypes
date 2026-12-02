import { PinType } from '@/enums/pinning';
import { setWindowItem, getWindowItem } from '@/store/windowStore';
import { RecommendationProductType, BundleRecommendationProfile } from '@/models/BundleRecommendationProfiles';

const setProductAtPosition = (pinningRules: BundleRecommendationProfile['pinningRules'] = [], productID: string, position: number) => {
    try {
        const result = [...pinningRules].filter(p => p.uid !== productID);
        const insertIndex = result?.findIndex(p => p.slot >= position);
        const finalIndex = insertIndex === -1 ? result.length : insertIndex;

        const newProduct = {
            uid: productID,
            slot: position,
            type: 'product',
            float: false,
        };

        result.splice(finalIndex, 0, newProduct);

        for (let i = 1; i < result.length; i++) {
            if (result[i].slot === result[i - 1].slot) {
                result[i].slot = result[i].slot + 1;
            }
        }
        return result;
    }
    catch (error) {
        throw error;
    }
};

const unsetProductAtPosition = (pinningRules: BundleRecommendationProfile['pinningRules'] = [], productID: string, shouldShift: boolean = false) => {
    try {
        const result = [...pinningRules];
        const productIndex = pinningRules?.findIndex(p => p.uid === productID);

        if (productIndex === -1) return result;

        result.splice(productIndex, 1);
        if (shouldShift) {
            for (let i = productIndex; i < result.length; i++) {
                result[i].slot = result[i].slot - 1;
            }
        }
        return result;
    }
    catch (error) {
        throw error;
    }
};

export const handlePinAction = (pinType: PinType, pinningRules: BundleRecommendationProfile['pinningRules'] = [], product: RecommendationProductType, productPosition: number = 0, shouldShift = false, isBundleSeed = false) => {
    try {

        let updatedPinningRules: BundleRecommendationProfile['pinningRules'] = [...pinningRules];

        switch (pinType) {
            case PinType.PIN_TYPE_HERE:
                updatedPinningRules = setProductAtPosition(pinningRules, product.id, productPosition);
                break;

            case PinType.PIN_TYPE_TOP:
                updatedPinningRules = setProductAtPosition(pinningRules, product.id, isBundleSeed ? 1 : 0);
                break;

            case PinType.PIN_BY_DOUBLE_CLICK:
                updatedPinningRules = setProductAtPosition(pinningRules, product.id, isBundleSeed ? 1 : 0);
                break;

            case PinType.PIN_BY_DRAG:
                updatedPinningRules = unsetProductAtPosition(pinningRules, product.id, shouldShift);
                updatedPinningRules = setProductAtPosition(updatedPinningRules, product.id, productPosition);
                break;
        }

        const pinProducts = getWindowItem('bundleRecommendationsPinProducts') || {};

        setWindowItem('bundleRecommendationsPinProducts', { ...pinProducts, [product.id]: product });

        return updatedPinningRules.sort((a, b) => a.slot - b.slot);
    }
    catch (error) {
        throw error;
    }
};

export const handleUnpinAction = (pinningRules: BundleRecommendationProfile['pinningRules'] = [], product: RecommendationProductType, shouldShift: boolean) => {
    try {
        const updatedPinningRules = unsetProductAtPosition(pinningRules, product.id, shouldShift);

        const pinProducts = getWindowItem('bundleRecommendationsPinProducts') || {};
        delete pinProducts[product.id];
        setWindowItem('bundleRecommendationsPinProducts', pinProducts);

        return updatedPinningRules;
    }
    catch (error) {
        throw error;
    }
};

export const computeDisplayRecommendedProductList = (pinningRules: BundleRecommendationProfile['pinningRules'], blockedItems?: string[] | null) => {
    let searchIndex = 0;
    const pinProducts = getWindowItem('bundleRecommendationsPinProducts') || {};
    const recommendedProducts = getWindowItem('bundleRecommendationsRecommendedProducts') || [];
    const normalizedProducts = recommendedProducts.map((product) => ({
        ...product,
        id: Array.isArray(product.id) ? product.id[0] : product.id,
        imageUrl: Array.isArray(product.imageUrl) ? product.imageUrl[0] : product.imageUrl,
        name: Array.isArray(product.name) ? product.name[0] : product.name,
        price: Array.isArray(product.price) ? product.price[0] : product.price,
    }));
    const naturalProducts = normalizedProducts
        .filter((product) => !pinProducts[product.id])
        .filter((product) => !blockedItems?.includes(product.id));

    const mergedList: (RecommendationProductType)[] = new Array(20).fill(null);
    pinningRules?.forEach(({ slot, uid }) => mergedList[slot] = pinProducts[uid]);

    for (let i = 0; i < mergedList.length; i++) {
        if (mergedList[i] === null && searchIndex < naturalProducts.length) {
            mergedList[i] = naturalProducts[searchIndex++];
        }
    }

    return mergedList;
};
