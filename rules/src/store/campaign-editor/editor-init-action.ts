import dayjs from 'dayjs';
import { Experiment } from '@/models/Experiment';
import { generateColors } from '@/utils/generic';
import { removeLocalStorageItem } from '@/utils/localStorage';
import { handleErrorAction } from '@/store/responseHandling/action';
import { ExperimentalFlagType } from '@/enums/experimental-flag-type';
import { deleteWindowItem, getWindowItem } from '@/store/windowStore';
import { CampaignPublishStatus } from '@/enums/campaigns-publish-status';
import { AddedProducts, Campaign, RemoveProducts } from '@/models/Campaign';
import { fetchProductListAction } from '@/store/campaign-editor/product-action';
import { setExperimentChangeStateAction, setExperimentStateAction } from '@/store/campaign-editor/experiment-action';
import { getUnpinningRulesProductsAction, resetCampaignSearchProductsStateAction } from '@/store/campaign-search-products/action';
import { getInheritableBoostsHash, unshiftPinProductsToHandleSearchAPIBehavior, generateVariations, recalculateBoundsAndAddColor } from '@/store/campaign-editor/helper-action';
import { ChildCampaignEditorFormState, EditorInitializationType, ExperimentChangeAction, ExperimentState, setEditorInitialized, setInitialCampaignEditorState, setResetCampaignEditorState, setResetGlobalCampaignEditorState, setTabValidationState } from '@/store/campaign-editor/slice';
import { createCampaignObjectAction, fetchMissingFieldStatsAction, getCampaignConflictsAction, getPublishStatusAction, processCopiedCampaignAction, setAllowedFeaturesAction, setCampaignStatusAction, setDefaultUILockStateModeAction, setParentCampaignEditorFormStateAction } from '@/store/campaign-editor/action';

export const initCampaignEditorAction = (
    EditorInitializationType: EditorInitializationType,
    campaignCreateQuery?: string,
    campaignIdToEdit?: number,
    variationId?: number,
    categoryCreateFields?: { filterField: string, filterValue: string }
) => {
    return async (dispatch: any, getState: any) => {
        try {
            const {
                experimentsState: { experimentMapById, activeExperimentByCampaignId },
                campaignsState: { liveTargetedParentCampaigns, liveTargetedChildCampaigns, firstGlobalCampaign },
                campaignEditorState: { currentCampaignIndex },
                websitesState: { selectedWebsite: { id: websiteId } },
                feedsState: { firstFeed },
                fieldsState: { fieldMapByKeyName, beaconBoostFields }
            } = getState();

            const campaignsMap = getWindowItem('campaignsMap');

            if (EditorInitializationType === 'NORMAL_CREATE') {
                // if create campaign do nothing. Create flow gets initiated through campaign create form
                // In Normal create flow this action will not be called
            }

            // Single Campaign Flow. No Experiments
            if (EditorInitializationType === 'COPIED_CREATE') {
                const copiedCampaign = sessionStorage.getItem('CopiedCampaign');

                let parsedCampaign: Campaign | null = null;

                if (copiedCampaign !== null) {
                    parsedCampaign = await dispatch(processCopiedCampaignAction(JSON.parse(copiedCampaign), websiteId, firstFeed.id));
                };

                if (parsedCampaign) {
                    sessionStorage.removeItem('CopiedCampaign');

                    const positionToSlotIndex: Record<number, number> = {};
                    const slotPositionMap: Record<number, number> = {};
                    parsedCampaign.slots?.forEach((slot, slotIndex) => {
                        slot.positions.forEach(position => {
                            positionToSlotIndex[position] = slot.index;
                            slotPositionMap[position] = slotIndex;
                        });
                    });
                    parsedCampaign.slotPositionMap = slotPositionMap;

                    const updatedAddedProductIdsToSlotIndexMap = {} as { [id: string]: number };
                    parsedCampaign.addedProducts.forEach(p => {
                        updatedAddedProductIdsToSlotIndexMap[p.code] = positionToSlotIndex[p.position] ?? -1;
                    });

                    const updatedRemovedProductIdsMap = {} as { [id: string]: number };
                    parsedCampaign.removedProducts.forEach(p => {
                        updatedRemovedProductIdsMap[p.code] = -1;
                    });

                    parsedCampaign.addedProductIdsToSlotIndexMap = updatedAddedProductIdsToSlotIndexMap;
                    parsedCampaign.removedProductIdsMap = updatedRemovedProductIdsMap;

                    if ('destinationWebsiteId' in parsedCampaign) {
                        delete parsedCampaign['destinationWebsiteId'];
                    }

                    dispatch(setParentCampaignEditorFormStateAction('INITIALISE', parsedCampaign));
                    dispatch(getCampaignConflictsAction(parsedCampaign));
                    dispatch(fetchMissingFieldStatsAction(parsedCampaign));
                    dispatch(getUnpinningRulesProductsAction(parsedCampaign.addedProducts, parsedCampaign.unpinningRules));
                }
            }

            // Single Campaign Flow. No Experiments
            if (EditorInitializationType === 'QUERIED_CREATE') {
                // When receiving a search query, we initialize a new campaign state based on that query.
                // This state represents a search-based campaign configuration that gets added to the form.
                const triggers = {
                    queries: [{
                        value: campaignCreateQuery || '',
                        type: 'exact'
                    }],
                    tags: [],
                    locations: [],
                    filters: [],
                };
                dispatch(createCampaignObjectAction(
                    'search',
                    triggers,
                    campaignsMap?.[firstGlobalCampaign ?? 0]?.boosts,
                    ExperimentalFlagType.EMPTY,
                ));
            }

            if (EditorInitializationType === 'CATEGORY_CREATE') {
                const triggers = {
                    queries: [],
                    tags: [],
                    locations: [],
                    filters: [{
                        field: categoryCreateFields?.filterField || '',
                        value: categoryCreateFields?.filterValue || ''
                    }],
                };
                dispatch(createCampaignObjectAction(
                    'filter',
                    triggers,
                    campaignsMap?.[firstGlobalCampaign ?? 0].boosts,
                    ExperimentalFlagType.EMPTY,
                ));
            }
            // Multiple Campaigns Flow
            if (EditorInitializationType === 'EDIT') {
                let currentWorkingCampaigns: Campaign[] = [];

                const parent = campaignsMap?.[campaignIdToEdit ?? 0];
                if (parent) currentWorkingCampaigns.push(parent as Campaign);

                // Identify the parent campaign.
                // If there's no experiment, it's simply the base campaign.
                // If part of an experiment, this will be the original (parent) campaign
                const parentCampaign = campaignsMap?.[liveTargetedParentCampaigns[campaignIdToEdit ?? 0]];
                const childCampaignIds = liveTargetedChildCampaigns[campaignIdToEdit ?? 0] ?? [];
                const childCampaigns = childCampaignIds.map((id: number) => campaignsMap?.[id]) as Campaign[];

                currentWorkingCampaigns.push(...childCampaigns);

                let activeExperiment = experimentMapById[activeExperimentByCampaignId[parentCampaign?.id ?? 0]]
                    ? {
                        ...experimentMapById[activeExperimentByCampaignId[parentCampaign?.id ?? 0]],
                        variations: [...(experimentMapById[activeExperimentByCampaignId[parentCampaign?.id ?? 0]].variations ?? [])],
                    }
                    : null;

                // We assign a color to each variation for UI display purposes.
                // These colors are not provided by the backend — we generate them on load
                // and on variation updates to ensure each variation has a unique and consistent color.
                if (activeExperiment?.variations) {
                    const usedColors = new Set<string>();

                    activeExperiment.variations = activeExperiment.variations.map((variation: { color?: string }) => {
                        const color = generateColors(usedColors);
                        usedColors.add(color);

                        return {
                            ...variation,
                            color
                        };
                    });

                    // If name doesn't exist backfill
                    activeExperiment.name = activeExperiment.name || 'Experiment ' + parentCampaign?.title;

                    // They are in UTC Format and dayJs keeps the UTC Format
                    const now = dayjs.utc();
                    const start = dayjs.utc(activeExperiment.startAt);
                    const end = dayjs.utc(activeExperiment.endAt);

                    let experimentLiveState: ExperimentState;
                    let experimentOperationState: ExperimentChangeAction = 'NO_ACTION';

                    if (start.isAfter(now)) {
                        experimentLiveState = 'DRAFT';
                    } else if (end.isBefore(now)) {
                        experimentLiveState = 'EXPIRED';
                        experimentOperationState = 'TERMINATE';
                    } else {
                        experimentLiveState = 'LIVE';
                    }

                    dispatch(setExperimentStateAction(experimentLiveState));
                    dispatch(setExperimentChangeStateAction(experimentOperationState));
                }
                // If partial campaigns are present but no experiment has been created yet. 
                // If only parent is created then also we need a check since we cannot update parent anymore
                if (!activeExperiment && parentCampaign?.abExperimentFlag === ExperimentalFlagType.ORIGINAL) {
                    const newChildCampaigns: ChildCampaignEditorFormState = childCampaigns;
                    // Ensure there are at least 2 variations for the experiment.
                    // If the current number of variations (child campaigns) is less than 2, 
                    // generate the missing variations based on the parent campaign.
                    const missingVariationsCount = 2 - childCampaigns.length;
                    if (missingVariationsCount > 0) {
                        const generatedChildCampaigns: ChildCampaignEditorFormState = Array.from({ length: missingVariationsCount }, () => ({
                            id: 0,
                            updatedAt: dayjs().utc().format(),
                            facetOrder: [],
                            boosts: [],
                            personalized: false,
                            addedProducts: [],
                            addedProductIdsToSlotIndexMap: {},
                            removedProductIdsMap: {},
                            removedProducts: [],
                            unpinningRules: [],
                            contents: [],
                            contexts: [],
                            productRules: [],
                            slots: [],
                            abExperimentFlag: ExperimentalFlagType.VARIATION,
                            abParentCampaignId: parentCampaign.id ?? 0,
                            cursor: 0,
                            publishStatus: null,
                            boostsHash: '',
                        }));

                        newChildCampaigns.push(...generatedChildCampaigns);
                    }

                    // Prepare the final variation campaigns this also applied bound values and variation names
                    const preparedVariations = recalculateBoundsAndAddColor(generateVariations(newChildCampaigns.length));
                    // Create a new experiment with a default duration of 1 minute

                    const experiment: Experiment = {
                        originalResourceId: parentCampaign?.id ?? 0,
                        originalResourceName: parentCampaign?.title ?? '',
                        startAt: '',
                        endAt: '',
                        createdAt: dayjs().utc().format(),
                        updatedAt: dayjs().utc().format(),
                        variations: preparedVariations
                    };

                    activeExperiment = experiment;
                    currentWorkingCampaigns = [parentCampaign, ...newChildCampaigns as Campaign[]];
                    // For partial experiments the experiment state will be partial so we don't update the originalCampaing since it will be locked
                    dispatch(setExperimentStateAction('PARTIAL'));
                }

                let updatedParentCampaign: Campaign = parentCampaign as Campaign;
                const updatedChildCampaigns: Campaign[] = [];

                currentWorkingCampaigns.forEach((campaign: Campaign) => {
                    const bannerContents = campaign.contents.map((restBanner, i) => ({ ...restBanner, index: i }));

                    const { addedProducts, slots } = unshiftPinProductsToHandleSearchAPIBehavior(bannerContents, campaign.addedProducts, campaign.slots);

                    // Normalize addedProducts in above campaign type it's in a simplified format (e.g., string[] instead of AddedProducts[])
                    const normalizedAddedProducts: AddedProducts[] = addedProducts.map(p => ({
                        id: p.code,
                        code: p.code,
                        position: p.position ?? null,
                        internalId: p.internalId,
                        ...(p.slotIndex !== undefined ? { slotIndex: p.slotIndex } : {})
                    }));

                    const normalizedRemovedProducts: RemoveProducts[] = (campaign.removedProducts as any[]).map(p => ({
                        code: p.code,
                        internalId: p.internalId,
                    }));

                    const positionToSlotIndex: Record<number, number> = {};
                    const slotPositionMap: Record<number, number> = {};
                    // TODO: Check better way to handle this
                    const updatedSlots = (slots || []).map(slot => {
                        const boosts = slot.boosts?.map(boost => {
                            if (beaconBoostFields.includes(fieldMapByKeyName?.[(boost).field])) {
                                return { ...boost, beaconBoost: true };
                            }
                            return boost;
                        });
                        return { ...slot, ...(boosts ? { boosts } : {}) };
                    });
                    updatedSlots.forEach((slot, slotIndex) => {
                        slot.positions.forEach(position => {
                            positionToSlotIndex[position] = slot.index;
                            slotPositionMap[position] = slotIndex;
                        });
                    });

                    const updatedAddedProductIdsToSlotIndexMap = {} as { [id: string]: number };
                    normalizedAddedProducts.forEach(p => {
                        updatedAddedProductIdsToSlotIndexMap[p.code] = positionToSlotIndex[p.position] ?? -1;
                    });

                    const updatedRemovedProductIdsMap = {} as { [id: string]: number };
                    normalizedRemovedProducts.forEach(p => {
                        updatedRemovedProductIdsMap[p.code] = -1;
                    });

                    const updatedCampaign = {
                        ...campaign,
                        slots: updatedSlots ?? [],
                        addedProducts: normalizedAddedProducts?.sort((a, b) => a.position - b.position),
                        addedProductIdsToSlotIndexMap: updatedAddedProductIdsToSlotIndexMap,
                        removedProducts: normalizedRemovedProducts,
                        removedProductIdsMap: updatedRemovedProductIdsMap,
                        contents: bannerContents,
                        slotPositionMap,
                        boostsHash: '',
                        cursor: 0,
                    };

                    // Global boost rules apply by default to any campaign with none of its own,
                    // including experiment parent/child campaigns - so carry them over for display here too.
                    if (updatedCampaign.boosts.length === 0) {
                        updatedCampaign.boosts = campaignsMap?.[firstGlobalCampaign ?? 0]?.boosts ?? [];
                    }

                    // Create boost hash after the Global fallback so it reflects the boosts actually shown
                    updatedCampaign.boostsHash = getInheritableBoostsHash(updatedCampaign.boosts);

                    if (updatedCampaign.abExperimentFlag === ExperimentalFlagType.ORIGINAL ||
                        updatedCampaign.abExperimentFlag === ExperimentalFlagType.EMPTY) {
                        updatedParentCampaign = updatedCampaign;
                    } else if (updatedCampaign.abExperimentFlag === ExperimentalFlagType.VARIATION) {
                        updatedChildCampaigns.push(updatedCampaign);
                    }
                });
                // Fix for content type if it doesn't exist in api response
                updatedParentCampaign.contents = updatedParentCampaign.contents.map((content) => {
                    if (!content.type) {
                        return { ...content, type: 'html' };
                    }
                    return content;
                });

                // Determine active campaign index:
                // - Prefer variationId if it matches a campaign
                // - Else use currentCampaignIndex if valid and exists in updatedChildCampaigns
                // - Fallback to 0
                let activeCampaignIndex = 0;

                const hasValidCurrentIndex = currentCampaignIndex >= 0 && Boolean(updatedChildCampaigns[currentCampaignIndex]);

                if (variationId && activeExperiment?.variations) {
                    const resourceId = activeExperiment?.variations.findIndex((variation: { id: number; }) => variation.id === variationId);
                    if (resourceId >= 0 && resourceId < childCampaigns.length) {
                        activeCampaignIndex = resourceId;
                    } else if (hasValidCurrentIndex) {
                        activeCampaignIndex = currentCampaignIndex;
                    }
                } else if (hasValidCurrentIndex) {
                    activeCampaignIndex = currentCampaignIndex;
                }

                await dispatch(setInitialCampaignEditorStateAction(
                    updatedParentCampaign,
                    updatedChildCampaigns,
                    activeExperiment,
                    activeCampaignIndex
                ));

                dispatch(setCampaignStatusAction(CampaignPublishStatus.UNPUBLISHED));
                dispatch(getPublishStatusAction(updatedParentCampaign.id ?? 0));
                dispatch(fetchMissingFieldStatsAction(updatedParentCampaign));
                dispatch(getUnpinningRulesProductsAction(updatedParentCampaign.addedProducts, updatedParentCampaign.unpinningRules));
            }
            dispatch(fetchProductListAction());
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
};

export const setInitialCampaignEditorStateAction = (
    parentCampaign: Campaign,
    childCampaigns: ChildCampaignEditorFormState,
    currentExperiment: Experiment,
    activeIndex: number
) => {
    return (dispatch: any, getState: any) => {
        const { campaignEditorState: { tabValidationState } } = getState();
        dispatch(setInitialCampaignEditorState({
            parentCampaign,
            childCampaigns,
            currentExperiment,
            activeIndex,
        }));
        dispatch(setAllowedFeaturesAction());
        dispatch(setDefaultUILockStateModeAction(activeIndex));

        // Initialize tabValidationState.childCampaigns to match childCampaignEditorFormState
        const emptyChildValidation = {
            campaign: false,
            context: false,
            personalization: false,
            boosts: false,
            filters: false,
            variants: false,
            experiments: false,
            banners: false,
            products: false,
            pins: false,
            slots: false,
        };

        dispatch(setTabValidationState({
            ...tabValidationState,
            childCampaigns: childCampaigns.map(() => ({ ...emptyChildValidation }))
        }));
    };
};

export const setEditorInitializedAction = (editorInitialized: boolean) =>
    (dispatch: any) => dispatch(setEditorInitialized(editorInitialized));

export const resetCampaignEditorStateAction = () =>
    (dispatch: any) => dispatch(setResetCampaignEditorState());

export const resetUnsavedExperimentAction = () =>
    (dispatch: any) => dispatch(resetCampaignEditorStateAction());

export const setResetGlobalCampaignEditorStateAction = () =>
    (dispatch: any) => {
        removeLocalStorageItem('AddedProducts');
        dispatch(setResetGlobalCampaignEditorState());
        dispatch(resetCampaignSearchProductsStateAction());

        deleteWindowItem('campaign-searchProductDetailsMap');
        deleteWindowItem('campaign-previewProductList');
        deleteWindowItem('campaign-findProductList');
        deleteWindowItem('campaign-productFacets');
        deleteWindowItem('campaign-bulkImportProductList');
        deleteWindowItem('campaign-exampleProductList');

        deleteWindowItem('campaign-addedProducts');
        deleteWindowItem('campaign-addedProductIdsToSlotIndexMap');
        deleteWindowItem('selectedSlotRange');
    };
