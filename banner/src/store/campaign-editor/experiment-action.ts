import dayjs from 'dayjs';
import { Experiment } from '@/models/Experiment';
import { generateColors } from '@/utils/generic';
import { ExperimentalFlagType } from '@/enums/experimental-flag-type';
import { generateVariations, getInheritableBoostsHash, prepareUiLockState, recalculateBoundsAndAddColor } from '@/store/campaign-editor/helper-action';
import { setAllChildCampaignEditorFormAction, setAllowedFeaturesAction, setCurrentCampaignIndexAction, setParentCampaignEditorFormStateAction, setValidateAllFieldsStateAction } from '@/store/campaign-editor/action';
import { ChildCampaignEditorFormState, ChooseWinnerDialogAction, ExperimentChangeAction, ExperimentState, LockMode, MaxCampaignVariationsLimit, setChooseWinnerDialogState, setCurrentExperiment, setExperimentChangeState, setExperimentState, setTabValidationState, setUILockState, setUILockTypeState, setWinnerSelectionScreen } from '@/store/campaign-editor/slice';

export const setExperimentChangeStateAction = (state: ExperimentChangeAction) =>
    (dispatch: any) => dispatch(setExperimentChangeState(state));

export const setExperimentDateChangeStateAction = (endAt: string) =>
    (dispatch: any, getState: any) => {
        const state = getState();
        const currentExperiment = state?.campaignEditorState?.currentExperiment;
        const experimentLiveState = state?.campaignEditorState?.experimentLiveState;

        const currentEndAt = endAt ? dayjs.utc(endAt) : null;
        const prevEndAt = currentExperiment?.endAt ? dayjs.utc(currentExperiment.endAt) : null;

        const isDateChanged = !currentEndAt?.isSame(prevEndAt);

        if (isDateChanged && ['LIVE', 'DRAFT'].includes(experimentLiveState ?? '')) {
            dispatch(setExperimentChangeStateAction('UPDATE_END_DATE'));
        }
    };

export const setCurrentExperimentAction = (experiment: Partial<Experiment> | null) => {
    return (dispatch: any, getState: any) => {
        const { campaignEditorState: { currentExperiment } } = getState();

        dispatch(setCurrentExperiment({
            ...currentExperiment,
            ...experiment
        }));
        dispatch(setAllowedFeaturesAction());
    };
};

export const updateCurrentExperimentAction = (experimentId: number) => {
    return (dispatch: any, getState: any) => {
        const { experimentsState: { experimentMapById } } = getState();
        const experiment = experimentMapById[experimentId];
        const isDefault = experiment?.winner?.selectionStatus === 'default';

        if (experiment && isDefault) {
            const usedColors = new Set<string>();

            const preparedVariations = experiment.variations.map((variation: { color?: string }) => {
                const color = generateColors(usedColors);
                usedColors.add(color);

                return {
                    ...variation,
                    color
                };
            });
            const updatedExperiment: Experiment = {
                ...experiment,
                variations: preparedVariations
            };
            dispatch(setCurrentExperiment(updatedExperiment));
        }
    };
};

export const setExperimentStateAction = (experimentLiveState: ExperimentState) =>
    (dispatch: any) => {
        dispatch(setExperimentState(experimentLiveState));

        let lockMode: LockMode;

        switch (experimentLiveState) {
            case 'UNSAVED':
            case 'DRAFT':
            case 'PARTIAL':
                lockMode = 'PARTIAL_LOCK';
                break;
            case 'LIVE':
            case 'EXPIRED':
                lockMode = 'LOCK_ALL';
                break;
            case 'EMPTY':
                lockMode = 'NO_LOCK';
                break;
            default:
                lockMode = 'NO_LOCK';
        }

        const updatedLocks = prepareUiLockState(lockMode);

        dispatch(setUILockState(updatedLocks));
        dispatch(setUILockTypeState(lockMode !== 'NO_LOCK' ? 'experiment' : null));
    };

export const updateExperimentVariationAction = (
    updatedVariation: Experiment['variations'][0],
    activeIndex: number
) => {
    return (dispatch: any, getState: any) => {
        const { campaignEditorState: { currentExperiment } } = getState();

        const updatedVariations = currentExperiment.variations.map((variation: any, index: number) =>
            index === activeIndex ? updatedVariation : variation
        );

        const updatedExperiment = {
            ...currentExperiment,
            variations: updatedVariations,
        };

        dispatch(setCurrentExperiment(updatedExperiment));
    };
};

export const setVariationBoundValuesAction = (bounds: number[]) => {
    return (dispatch: any, getState: any) => {
        const { campaignEditorState: { currentExperiment } } = getState();

        const updatedVariations = bounds.map((value, index) => {
            const lowerBound = index === 0 ? 0 : bounds[index - 1] + 1;
            const upperBound = value;

            return {
                ...currentExperiment.variations[index],
                lowerBound,
                upperBound,
            };
        });

        const updatedExperiment = {
            ...currentExperiment,
            variations: updatedVariations,
        };

        dispatch(setCurrentExperiment(updatedExperiment));
    };
};

export const createCampaignVariationsAction = () => {
    return async (dispatch: any, getState: any) => {
        const { campaignEditorState: { parentCampaignEditorState, tabValidationState } } = getState();

        const updatedParentCampaign = {
            ...parentCampaignEditorState,
            abExperimentFlag: ExperimentalFlagType.ORIGINAL,
            abParentCampaignId: 0
        };

        // Cleanup SlotIndex from Banners and AddedProducts in the parent campaign before creating variations
        const newChildCampaigns: ChildCampaignEditorFormState = Array.from({ length: 2 }, () => ({
            abExperimentFlag: ExperimentalFlagType.VARIATION,
            abParentCampaignId: parentCampaignEditorState.id ?? 0,
            facetOrder: parentCampaignEditorState.facetOrder,
            boosts: parentCampaignEditorState.boosts,
            boostsHash: getInheritableBoostsHash(parentCampaignEditorState.boosts),
            personalized: parentCampaignEditorState.personalized,
            addedProducts: parentCampaignEditorState.addedProducts,
            addedProductIdsToSlotIndexMap: parentCampaignEditorState.addedProductIdsToSlotIndexMap,
            removedProducts: parentCampaignEditorState.removedProducts,
            removedProductIdsMap: parentCampaignEditorState.removedProductIdsMap,
            slotPositionMap: parentCampaignEditorState.slotPositionMap,
            unpinningRules: parentCampaignEditorState.unpinningRules,
            contents: parentCampaignEditorState.contents,
            productRules: parentCampaignEditorState.productRules,
            slots: parentCampaignEditorState.slots,
            updatedAt: dayjs().utc().format(),
            publishStatus: null,
            cursor: 0,
            id: 0,
        }));

        const updatedVariations = recalculateBoundsAndAddColor(generateVariations(2));
        const local = dayjs().utc().format();
        const experiment: Experiment = {
            originalResourceId: parentCampaignEditorState?.id ?? 0,
            originalResourceName: parentCampaignEditorState?.title ?? '',
            startAt: '',
            endAt: '',
            createdAt: local,
            updatedAt: local,
            variations: updatedVariations
        };

        dispatch(setParentCampaignEditorFormStateAction('EXPERIMENTS', updatedParentCampaign));
        dispatch(setAllChildCampaignEditorFormAction(newChildCampaigns));
        dispatch(setCurrentExperiment(experiment));
        dispatch(setExperimentStateAction('UNSAVED'));
        dispatch(setCurrentCampaignIndexAction(0));
        // After validating all fields during "Save Campaign", we reset the state before creating the experiment
        dispatch(setValidateAllFieldsStateAction(false));

        // Initialize tabValidationState for childCampaigns for new experiment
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
            childCampaigns: [emptyChildValidation, emptyChildValidation]
        }));
    };
};

export const addCampaignVariationAction = () => {
    return (dispatch: any, getState: any) => {
        const { campaignEditorState: { childCampaignEditorFormState, parentCampaignEditorState, currentExperiment, tabValidationState } } = getState();
        if (childCampaignEditorFormState.length >= MaxCampaignVariationsLimit) return;

        const newChildCampaigns: ChildCampaignEditorFormState = [{
            abExperimentFlag: ExperimentalFlagType.VARIATION,
            abParentCampaignId: parentCampaignEditorState.id,
            facetOrder: parentCampaignEditorState.facetOrder,
            boosts: parentCampaignEditorState.boosts,
            boostsHash: getInheritableBoostsHash(parentCampaignEditorState.boosts),
            addedProducts: parentCampaignEditorState.addedProducts,
            addedProductIdsToSlotIndexMap: parentCampaignEditorState.addedProductIdsToSlotIndexMap,
            removedProducts: parentCampaignEditorState.removedProducts,
            removedProductIdsMap: parentCampaignEditorState.removedProductIdsMap,
            slotPositionMap: parentCampaignEditorState.slotPositionMap,
            unpinningRules: parentCampaignEditorState.unpinningRules,
            personalized: parentCampaignEditorState.personalized,
            contents: parentCampaignEditorState.contents,
            productRules: parentCampaignEditorState.productRules,
            slots: parentCampaignEditorState.slots,
            updatedAt: dayjs().utc().format(),
            publishStatus: null,
            cursor: 0,
            id: 0,
        }];

        const newVariation: Experiment['variations'][0] = {
            resourceId: 0,
            name: '',
            color: '',
            description: '',
            lowerBound: 0,
            upperBound: 0,
        };

        const newVariations = [...currentExperiment.variations, newVariation];

        const updatedVariations = recalculateBoundsAndAddColor(newVariations);

        const updatedExperiment = {
            ...currentExperiment,
            variations: updatedVariations
        };
        const updatedCampaigns = [...childCampaignEditorFormState, ...newChildCampaigns];

        dispatch(setAllChildCampaignEditorFormAction(updatedCampaigns));
        dispatch(setCurrentExperiment(updatedExperiment));
        dispatch(setCurrentCampaignIndexAction(updatedVariations.length - 1));

        // Sync tabValidationState for childCampaigns
        const newChildValidation = {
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
            childCampaigns: [...tabValidationState.childCampaigns, newChildValidation]
        }));
    };
};

export const removeCampaignVariationAction = (indexToRemove: number) => {
    return (dispatch: any, getState: any) => {
        const { campaignEditorState: { childCampaignEditorFormState, currentExperiment, currentCampaignIndex, tabValidationState } } = getState();
        const filteredChildCampaigns = childCampaignEditorFormState.filter((_: any, i: number) => i !== indexToRemove);
        const filteredExperimentVariations = currentExperiment.variations.filter((_: any, i: number) => i !== indexToRemove);
        const updatedVariations = recalculateBoundsAndAddColor(filteredExperimentVariations);

        const updatedExperiment = {
            ...currentExperiment,
            variations: updatedVariations
        };

        let newIndex = currentCampaignIndex;
        if (currentCampaignIndex === indexToRemove) {
            // If removed index was the current one, move to previous if possible
            newIndex = Math.max(0, indexToRemove - 1);
        } else if (currentCampaignIndex > indexToRemove) {
            // If current index was after the removed one, shift it back by one
            newIndex = currentCampaignIndex - 1;
        }

        dispatch(setCurrentExperiment(updatedExperiment));
        dispatch(setCurrentCampaignIndexAction(newIndex));
        dispatch(setAllChildCampaignEditorFormAction(filteredChildCampaigns));

        // Sync tabValidationState for childCampaign
        const newChildCampaignsValidation = tabValidationState.childCampaigns.filter((_: any, i: number) => i !== indexToRemove);
        dispatch(setTabValidationState({ ...tabValidationState, childCampaigns: newChildCampaignsValidation }));
    };
};

export const setCampaignChooseWinnerDialogAction = (chooseWinnerDialogAction: ChooseWinnerDialogAction) =>
    (dispatch: any) => dispatch(setChooseWinnerDialogState(chooseWinnerDialogAction));


export const setSelectedWinnerScreenAction = (selectedWinnerScreen: boolean) =>
    (dispatch: any) => dispatch(setWinnerSelectionScreen(selectedWinnerScreen));
