import isEqual from 'lodash/isEqual';
import cloneDeep from 'lodash/cloneDeep';
import { Experiment } from '@/models/Experiment';
import { generateColors } from '@/utils/generic';
import { Boost, Campaign, Content } from '@/models/Campaign';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import { Product, SearchProducts } from '@/models/SearchProducts';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import { ChildCampaignEditorFormState, LockMode } from '@/store/campaign-editor/slice';

export const generateVariations = (count: number): Experiment['variations'] => {
    const variations: Experiment['variations'] = [];

    for (let i = 0; i < count; i++) {
        variations.push({
            resourceId: 0,
            name: '',
            color: '',
            description: '',
            lowerBound: 0,
            upperBound: 0,
        });
    }

    return variations;
};

export const recalculateBoundsAndAddColor = (variations: Experiment['variations']): Experiment['variations'] => {
    const count = variations.length;
    const step = Math.floor(100 / count);

    const usedColors: Set<string> = new Set();

    const variationsNames = variations.map((variation) => variation.name).filter((name) => name.length > 0);
    const usedNames: Set<string> = new Set(variationsNames);

    let lowerBound = 0, upperBound = step;

    return variations.map((variation, index) => {
        const color = variation.color || generateColors(usedColors);
        let name = getVariationName(usedNames);
        if (variation.name.length > 0) name = variation.name;
        else if (index === 0) name = 'Control';

        usedColors.add(color);
        usedNames.add(name);

        const updatedVariation = {
            ...variation,
            name,
            color,
            lowerBound,
            ...(index === count - 1 ? { upperBound: 99 } : { upperBound }),
        };

        lowerBound = upperBound + 1;
        upperBound = step + upperBound;

        return updatedVariation;
    });
};

const getVariationName = (usedNames: Set<string>) => {
    const variationName = ['1', '2', '3', '4'];

    const availableName = variationName.find(name => !usedNames.has(name));

    return availableName || '1';
};

export const prepareUiLockState = (
    mode: LockMode
): Record<CampaignEditorSettingsTypes, boolean> => {
    const lockState: Record<CampaignEditorSettingsTypes, boolean> = {} as Record<CampaignEditorSettingsTypes, boolean>;
    const allKeys = Object.values(CampaignEditorSettingsTypes);

    switch (mode) {
        case 'LOCK_ALL':
            for (const key of allKeys) {
                lockState[key] = true;
            }
            break;

        case 'NO_LOCK':
            for (const key of allKeys) {
                lockState[key] = false;
            }
            break;

        case 'PARTIAL_LOCK':
            const lockedKeys = ['campaign', 'context'];
            for (const key of allKeys) {
                lockState[key] = lockedKeys.includes(key);
            }
            break;
        case 'LOCK_EXCEPT_SLOTS':
            for (const key of allKeys) {
                lockState[key] = key !== 'slots';
            }
            break;

        default:
            for (const key of allKeys) {
                lockState[key] = false;
            }
            break;
    }

    return lockState;
};

export const createProductMapById = (products: any[], pinunpinProducts: Product[]) => {
    const newProducts: { [productId: string]: Product } = {};
    products.forEach((addedProduct) => {
        const matchedProduct = pinunpinProducts?.find((product: { groupId: string }) =>
            product.groupId === (addedProduct.code || addedProduct));

        if (matchedProduct) {
            newProducts[matchedProduct.groupId] = matchedProduct;
        }
    });

    return newProducts;
};

export const computePreviewProductListWithInlineBanners = (
    contents: Content[],
    previewProducts: SearchProducts
) => {

    const baseProductList: Array<Product | Campaign['contents'][0]> = previewProducts.results;

    if (!contents || contents.length === 0)
        return baseProductList;

    // Step 2: Insert inline banners at correct indices
    const inlineBanners = contents
        .filter(content => content.placement === 'inline')
        .sort((a, b) => a.config.inlineIndex - b.config.inlineIndex);

    // Step 3: Efficiently merge banners into baseProductList
    const finalList: Array<Product | Campaign['contents'][0]> = [];
    let bannerIndex = 0, i = 0;

    while (i < baseProductList.length) {
        if (bannerIndex < inlineBanners.length && inlineBanners[bannerIndex].config.inlineIndex === finalList.length) {
            finalList.push(inlineBanners[bannerIndex]);
            bannerIndex++;
        }
        else {
            finalList.push(baseProductList[i]);
            i++;
        }
    }

    // If any banners remain (inlineIndex > list length), append them
    while (bannerIndex < inlineBanners.length) {
        finalList.push(inlineBanners[bannerIndex++]);
    }

    return finalList;
};

/**
 * ----------------------------------------------------------------------------
 * Search API compatibility layer
 * ----------------------------------------------------------------------------
 *
 * ## Background
 *
 * During the initial development of the Slotted Merchandising feature, inline
 * banners did not reserve their own positions in the product list. Instead,
 * banners shared positions with products.
 *
 * This led to several issues:
 * - Creating slots from positions containing banners could fail.
 * - Adding or removing banners required slots to be expanded or compressed.
 * - Overall editor behaviour became difficult to reason about, resulting in a
 *   poor user experience.
 *
 * To address these problems, the Console team decided that inline banners
 * should occupy their own reserved positions within the editor.
 *
 * Example (Editor):
 *
 *   Position:  0   1   2   3   4
 *              P   B   P   S   P
 *
 * where:
 *   P = Product
 *   B = Inline Banner
 *   S = Slot
 *
 * ## Problem
 *
 * The editor now treats banners as first-class items with unique positions.
 * However, the Search API does not currently support this model. Banner
 * positions are ignored, so the API expects product positions and slot ranges
 * as if banners do not exist.
 *
 * ## Solution
 *
 * As discussed with Steve, we maintain a temporary transformation layer
 * between the editor and the Search API.
 *
 * Before saving a campaign
 * (shiftPinProductsToHandleSearchAPIBehavior):
 * - Shift pinned product positions left to remove banner positions.
 * - Shift slots left and compress their ranges to account for the removed
 *   banner positions.
 *
 * When loading a campaign into the editor
 * (unshiftPinProductsToHandleSearchAPIBehavior):
 * - Shift pinned product positions right to restore reserved banner positions.
 * - Expand and shift slot ranges back to their original editor layout.
 *
 * This allows the editor to maintain a consistent and intuitive layout while
 * remaining compatible with the current Search API behaviour.
 *
 * ## Future
 *
 * Once the Search API starts returning inline banners as part of the results
 * array (with reserved positions), this compatibility layer can be removed.
 * ----------------------------------------------------------------------------
 */

/**
 * shiftPinProductsToHandleSearchAPIBehavior ->
 * Converts the editor layout into the representation expected by the Search API.
 *
 * --------------------------------------------------------------------------
 * Scenario 1 - No inline banners
 * --------------------------------------------------------------------------
 *
 * Input
 *
 * contents = []
 *
 * addedProducts = [
 *   { code: 'A', position: 0 },
 *   { code: 'B', position: 3 },
 * ]
 *
 * slots = [
 *   { index: 0, positions: [4, 5] }
 * ]
 *
 * Output
 *
 * addedProducts = [
 *   { code: 'A', position: 0 },
 *   { code: 'B', position: 3 },
 * ]
 *
 * slots = [
 *   { index: 0, positions: [4, 5] }
 * ]
 *
 * --------------------------------------------------------------------------
 * Scenario 2 - Standalone banner shifts pinned products
 * --------------------------------------------------------------------------
 *
 * Input
 *
 * contents = [
 *   { placement: 'inline', config: { inlineIndex: 1 } }
 * ]
 *
 * addedProducts = [
 *   { code: 'A', position: 0 },
 *   { code: 'C', position: 2 },
 *   { code: 'D', position: 4 },
 * ]
 *
 * slots = []
 *
 * Output
 *
 * addedProducts = [
 *   { code: 'A', position: 0 },
 *   { code: 'C', position: 1 },
 *   { code: 'D', position: 3 },
 * ]
 *
 * slots = []
 *
 * --------------------------------------------------------------------------
 * Scenario 3 - Standalone banner shifts slot start
 * --------------------------------------------------------------------------
 *
 * Input
 *
 * contents = [
 *   { placement: 'inline', config: { inlineIndex: 1 } }
 * ]
 *
 * addedProducts = [
 *   { code: 'A', position: 0 },
 *   { code: 'C', position: 2 },
 * ]
 *
 * slots = [
 *   { index: 0, positions: [3, 4] }
 * ]
 *
 * Output
 *
 * addedProducts = [
 *   { code: 'A', position: 0 },
 *   { code: 'C', position: 1 },
 * ]
 *
 * slots = [
 *   { index: 0, positions: [2, 3] }
 * ]
 *
 * --------------------------------------------------------------------------
 * Scenario 4 - Banner attached to a slot
 * --------------------------------------------------------------------------
 *
 * Input
 *
 * contents = [
 *   { placement: 'inline', config: { inlineIndex: 4, slotIndex: 0 } }
 * ]
 *
 * addedProducts = [
 *   { code: 'A', position: 0 },
 *   { code: 'C', position: 1 },
 * ]
 *
 * slots = [
 *   { index: 0, positions: [3, 4, 5] }
 * ]
 *
 * Output
 *
 * addedProducts = [
 *   { code: 'A', position: 0 },
 *   { code: 'C', position: 1 },
 * ]
 *
 * slots = [
 *   { index: 0, positions: [3, 4] }
 * ]
 *
 * --------------------------------------------------------------------------
 * Scenario 5 - Standalone banner before slot + banner inside slot
 * --------------------------------------------------------------------------
 *
 * Input
 *
 * contents = [
 *   { placement: 'inline', config: { inlineIndex: 1 } },
 *   { placement: 'inline', config: { inlineIndex: 5, slotIndex: 0 } }
 * ]
 *
 * addedProducts = [
 *   { code: 'A', position: 0 },
 *   { code: 'C', position: 2 },
 * ]
 *
 * slots = [
 *   { index: 0, positions: [4, 5, 6] }
 * ]
 *
 * Output
 *
 * addedProducts = [
 *   { code: 'A', position: 0 },
 *   { code: 'C', position: 1 },
 * ]
 *
 * slots = [
 *   { index: 0, positions: [3, 4] }
 * ]
 */

export const shiftPinProductsToHandleSearchAPIBehavior = (
    contents: Campaign['contents'],
    addedProducts: Campaign['addedProducts'],
    slots: Campaign['slots']
) => {
    const inlineBanners = contents
        .filter(content => content.placement === 'inline')
        .sort((a, b) => a.config.inlineIndex - b.config.inlineIndex);

    if (inlineBanners.length === 0) {
        return { addedProducts, slots };
    }

    const maxInlinePosition = Math.max(-1, ...inlineBanners.map(banner => banner.config.inlineIndex)) || 0;
    const maxProductPosition = addedProducts?.reduce((max, product) => Math.max(max, product.position), -1) || 0;
    const maxSlotPosition = slots?.reduce((max, slot) => Math.max(max, ...slot.positions), -1) || 0;
    const maxPosition = Math.max(maxInlinePosition, maxProductPosition, maxSlotPosition);
    const layout: Array<string | 'banner' | null> = new Array(maxPosition + 1).fill(null);

    // Add banners
    inlineBanners.forEach(banner => {
        layout[banner.config.inlineIndex] = 'banner';
    });

    // Add pinned products
    addedProducts.forEach(product => layout[product.position] = product.code);

    // Create original position -> Search API position mapping
    const positionMap = new Map<number, number>();

    let shiftedPosition = 0;

    layout.forEach((item, originalPosition) => {
        if (item !== 'banner') {
            positionMap.set(originalPosition, shiftedPosition);
            shiftedPosition++;
        }
    });

    // Shift pinned products
    const shiftedProducts = addedProducts.map(product => ({
        ...product,
        position: positionMap.get(product.position) ?? product.position,
    }));

    // Shift slots and shrink when banners are removed
    const bannerCountMap = new Map();

    inlineBanners.forEach(({ config: { slotIndex } }) => {
        bannerCountMap.set(slotIndex, (bannerCountMap.get(slotIndex) || 0) + 1);
    });

    const shiftedSlots = slots?.map(slot => {
        const shiftCount = inlineBanners.filter(banner => banner.config.slotIndex !== slot.index && banner.config.inlineIndex <= slot.positions[0]).length;
        const bannerCount = bannerCountMap.get(slot.index) || 0;
        const newLength = slot.positions.length - bannerCount;
        const startPosition = slot.positions[0] - shiftCount;

        return {
            ...slot,
            positions: Array.from({ length: newLength }, (_, i) => startPosition + i),
        };
    });

    return {
        addedProducts: shiftedProducts,
        slots: shiftedSlots,
    };
};

/**
 * unshiftPinProductsToHandleSearchAPIBehavior ->
 * Restores the editor layout from the Search API representation.
 *
 * The Search API does not include standalone banner positions in the results array, so this function
 * reinserts them when loading a campaign into the editor.
 *
 * --------------------------------------------------------------------------
 * Scenario 1 - No inline banners
 * --------------------------------------------------------------------------
 *
 * Input
 *
 * contents = []
 *
 * addedProducts = [
 *   { code: 'A', position: 0 },
 *   { code: 'B', position: 3 },
 * ]
 *
 * slots = [
 *   { index: 0, positions: [4, 5] }
 * ]
 *
 * Output
 *
 * addedProducts = [
 *   { code: 'A', position: 0 },
 *   { code: 'B', position: 3 },
 * ]
 *
 * slots = [
 *   { index: 0, positions: [4, 5] }
 * ]
 *
 * --------------------------------------------------------------------------
 * Scenario 2 - Restore standalone banner position
 * --------------------------------------------------------------------------
 *
 * Input
 *
 * contents = [
 *   { placement: 'inline', config: { inlineIndex: 1 } }
 * ]
 *
 * addedProducts = [
 *   { code: 'A', position: 0 },
 *   { code: 'C', position: 1 },
 *   { code: 'D', position: 3 },
 * ]
 *
 * slots = []
 *
 * Output
 *
 * addedProducts = [
 *   { code: 'A', position: 0 },
 *   { code: 'C', position: 2 },
 *   { code: 'D', position: 4 },
 * ]
 *
 * slots = []
 *
 * --------------------------------------------------------------------------
 * Scenario 3 - Restore slot position after standalone banner
 * --------------------------------------------------------------------------
 *
 * Input
 *
 * contents = [
 *   { placement: 'inline', config: { inlineIndex: 1 } }
 * ]
 *
 * addedProducts = [
 *   { code: 'A', position: 0 },
 *   { code: 'C', position: 1 },
 * ]
 *
 * slots = [
 *   { index: 0, positions: [2, 3] }
 * ]
 *
 * Output
 *
 * addedProducts = [
 *   { code: 'A', position: 0 },
 *   { code: 'C', position: 2 },
 * ]
 *
 * slots = [
 *   { index: 0, positions: [3, 4] }
 * ]
 *
 * --------------------------------------------------------------------------
 * Scenario 4 - Restore banner position inside a slot
 * --------------------------------------------------------------------------
 *
 * Input
 *
 * contents = [
 *   { placement: 'inline', config: { inlineIndex: 4, slotIndex: 0 } }
 * ]
 *
 * addedProducts = [
 *   { code: 'A', position: 0 },
 *   { code: 'C', position: 1 },
 * ]
 *
 * slots = [
 *   { index: 0, positions: [3, 4] }
 * ]
 *
 * Output
 *
 * addedProducts = [
 *   { code: 'A', position: 0 },
 *   { code: 'C', position: 1 },
 * ]
 *
 * slots = [
 *   { index: 0, positions: [3, 4, 5] }
 * ]
 *
 * --------------------------------------------------------------------------
 * Scenario 5 - Restore standalone banner before slot and banner inside slot
 * --------------------------------------------------------------------------
 *
 * Input
 *
 * contents = [
 *   { placement: 'inline', config: { inlineIndex: 1 } },
 *   { placement: 'inline', config: { inlineIndex: 5, slotIndex: 0 } }
 * ]
 *
 * addedProducts = [
 *   { code: 'A', position: 0 },
 *   { code: 'C', position: 1 },
 * ]
 *
 * slots = [
 *   { index: 0, positions: [3, 4] }
 * ]
 *
 * Output
 *
 * addedProducts = [
 *   { code: 'A', position: 0 },
 *   { code: 'C', position: 2 },
 * ]
 *
 * slots = [
 *   { index: 0, positions: [4, 5, 6] }
 * ]
 */

export const unshiftPinProductsToHandleSearchAPIBehavior = (
    contents: Campaign['contents'],
    addedProducts: Campaign['addedProducts'],
    slots: Campaign['slots']
) => {
    const inlineBanners = contents
        .filter(content => content.placement === 'inline')
        .sort((a, b) => a.config.inlineIndex - b.config.inlineIndex);

    if (inlineBanners.length === 0) {
        return { addedProducts, slots };
    }

    const maxInlinePosition = Math.max(-1, ...inlineBanners.map(banner => banner.config.inlineIndex)) || 0;
    const maxProductPosition = addedProducts?.reduce((max, product) => Math.max(max, product.position), -1) || 0;
    const maxSlotPosition = slots?.reduce((max, slot) => Math.max(max, ...slot.positions), -1) || 0;
    const maxPosition = Math.max(maxInlinePosition, maxProductPosition + inlineBanners.length, maxSlotPosition + inlineBanners.length);
    const layout: Array<'banner' | null> = new Array(maxPosition + 1).fill(null);

    inlineBanners.forEach(banner => {
        layout[banner.config.inlineIndex] = 'banner';
    });

    // shifted position -> original position
    const reversePositionMap = new Map<number, number>();

    let shiftedPosition = 0;

    layout.forEach((item, originalPosition) => {
        if (item !== 'banner') {
            reversePositionMap.set(shiftedPosition, originalPosition);
            shiftedPosition++;
        }
    });

    const shiftedProducts = addedProducts.map(product => ({
        ...product,
        position: reversePositionMap.get(product.position) ?? product.position,
    }));

    // Shift slots and shrink when banners are removed
    const bannerCountMap = new Map();

    inlineBanners.forEach(({ config: { slotIndex } }) => {
        bannerCountMap.set(slotIndex, (bannerCountMap.get(slotIndex) || 0) + 1);
    });

    const shiftedSlots = slots?.map(slot => {
        let startPosition = slot.positions[0];
        const bannerCount = bannerCountMap.get(slot.index) || 0;
        const newLength = slot.positions.length + bannerCount;
        const maxPosition = Math.max(...inlineBanners.map(b => b.config.inlineIndex), ...slots.flatMap(s => s.positions));
        const positions = Array(maxPosition + 1).fill(null);
        inlineBanners.forEach(banner => {
            if (banner.config.slotIndex !== slot.index && banner.config.inlineIndex <= startPosition) {
                positions[banner.config.inlineIndex] = 'banner';
                startPosition++;
            }
        });

        return {
            ...slot,
            positions: Array.from({ length: newLength }, (_, i) => startPosition + i)
        };
    });

    return {
        addedProducts: shiftedProducts,
        slots: shiftedSlots,
    };
};

// We are using this to make copy of original experiment and campaigns so we can update its property
// A campaign's boosts that are identical to the Global campaign's are pure inheritance (auto-filled
// for display/validation only) and should not be persisted as if user-authored - runtime already
// falls back to the Global campaign's rules for any campaign with none of its own.
const resolveBoostsForSave = (
    triggerType: string | undefined,
    boosts: Boost[],
    globalBoosts: Boost[]
): Boost[] => {
    if (triggerType === CampaignTriggerType.GLOBAL) return boosts;
    if (globalBoosts.length > 0 && isEqual(boosts, globalBoosts)) return [];
    return boosts;
};

// Hash of the boosts a slot can inherit from its campaign. `contains` rules are not supported in slots, and
// `beaconBoost` is a UI-only flag, so both are ignored to let a slot that mirrors the campaign match its hash.
export const getInheritableBoostsHash = (boosts: Boost[] = []): string =>
    JSON.stringify(
        boosts
            .filter((boost) => boost.operator !== 'contains')
            .map(({ beaconBoost: _beaconBoost, ...boost }: Boost) => boost)
    );

export const normalizeCampaignExperimentData = (
    currentParentCampaign: Campaign,
    currentChildCampaign: ChildCampaignEditorFormState,
    currentExperiment: Experiment,
    globalBoosts: Boost[] = []
) => {
    const {
        addedProductIdsToSlotIndexMap: _addedProductIdsToSlotIndexMap,
        cursor: _cursor,
        boostsHash: _boostsHash,
        slotPositionMap: _slotPositionMap,
        ...restParentCampaign
    } = currentParentCampaign;


    const { addedProducts, slots } = shiftPinProductsToHandleSearchAPIBehavior(restParentCampaign.contents, restParentCampaign.addedProducts, restParentCampaign.slots);

    const parentCampaign = {
        ...restParentCampaign,
        boosts: resolveBoostsForSave(restParentCampaign.triggerType, restParentCampaign.boosts, globalBoosts),
        addedProducts: (addedProducts || []).map((p) => ({
            code: p.code,
            position: p.position,
            ...(p.slotIndex !== undefined ? { slotIndex: p.slotIndex } : {})
        })),
        removedProducts: restParentCampaign.removedProducts.map((p) => ({
            code: p.code,
        })),
        contents: restParentCampaign.contents.map(({ index: _unused, ...content }) => content),
        slots:
            (slots || []).map((slot) => ({
                ...slot,
                boosts: slot.boosts?.map(({ beaconBoost: _beaconBoost, ...boost }) => boost) || []
            })),
    };

    const childCampaigns = currentChildCampaign.map(({
        addedProductIdsToSlotIndexMap: _addedProductIdsToSlotIndexMap,
        cursor: _cursor,
        boostsHash: _boostsHash,
        slotPositionMap: _slotPositionMap,
        ...restChild }) => {

        const { addedProducts, slots } = shiftPinProductsToHandleSearchAPIBehavior(restChild.contents, restChild.addedProducts, restChild.slots);

        return {
            ...restChild,
            boosts: resolveBoostsForSave(currentParentCampaign.triggerType, restChild.boosts, globalBoosts),
            addedProducts: (addedProducts || []).map((p) => ({
                code: p.code,
                position: p.position,
                ...(p.slotIndex !== undefined ? { slotIndex: p.slotIndex } : {})
            })),
            removedProducts: restChild.removedProducts.map(({ code }) => ({ code })),
            contents: restChild.contents.map(({ index: _unused, ...content }) => content),
            slots:
                (slots ?? []).map((slot) => ({
                    ...slot,
                    boosts: slot.boosts?.map(({ beaconBoost: _beaconBoost, ...boost }) => boost) || []
                })),
        };
    });

    // Creating variations here separately for deep clone to avoid issue with frozen object
    const experiment = cloneDeep({
        ...currentExperiment,
        originalResourceName: currentExperiment?.originalResourceName ?? currentParentCampaign.title,
    });

    return { parentCampaign, childCampaigns, experiment };
};

export const sortFieldStatsValues = (a: number | string, b: number | string) => {
    const numA = typeof a === 'string' && !isNaN(Number(a)) ? Number(a) : a;
    const numB = typeof b === 'string' && !isNaN(Number(b)) ? Number(b) : b;

    if (typeof numA === 'number' && typeof numB === 'number') {
        return numA - numB;
    }
    if (typeof a === 'string' && typeof b === 'string') {
        return a.toLowerCase().localeCompare(b.toLowerCase());

    }
    return 0;
};
