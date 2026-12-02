import { AppThunk } from '@/store';
import { Campaign } from '@/models/Campaign';
import { setExperimentStateAction } from '@/store/campaign-editor/experiment-action';
import { getInheritableBoostsHash, prepareUiLockState } from '@/store/campaign-editor/helper-action';
import { setSlotSelectionState, setUILockState, SlotSelectionAction } from '@/store/campaign-editor/slice';
import { setChildCampaignEditorFormAction, setParentCampaignEditorFormStateAction } from '@/store/campaign-editor/action';

export const setSlotSelectionStateAction = (slotState: SlotSelectionAction): AppThunk =>
    (dispatch, getState) => {
        const { campaignEditorState: { experimentLiveState } } = getState();

        dispatch(setSlotSelectionState(slotState));

        switch (slotState.type) {
            case 'RESET_SLOT':
                if (experimentLiveState !== 'EMPTY') {
                    dispatch(setExperimentStateAction(experimentLiveState));
                } else {
                    dispatch(setUILockState(prepareUiLockState('NO_LOCK')));
                }
                break;

            case 'CREATE_SLOT':
            case 'EDIT_SLOT':
                dispatch(setUILockState(prepareUiLockState('LOCK_EXCEPT_SLOTS')));
                break;
        }
    };

export const createNewSlotAction = (): AppThunk =>
    (dispatch, getState) => {
        const {
            campaignEditorState: {
                experimentLiveState,
                childCampaignEditorFormState,
                currentCampaignIndex,
                parentCampaignEditorState
            },
            fieldsState: {
                beaconBoostFields,
                fieldMapByKeyName
            }
        } = getState();
        const currentCampaign = experimentLiveState !== 'EMPTY' ?
            childCampaignEditorFormState[currentCampaignIndex] :
            parentCampaignEditorState;
        const slots = currentCampaign?.slots ?? [];
        const usedIndexes = slots.map((slot: { index: number; }) => slot.index);
        const nextIndex =
            [...Array(slots.length + 1).keys()]
                .find((i) => !usedIndexes.includes(i)) ?? 0;

        // `contains` boost rules are only supported at the campaign level, so slots don't inherit them
        const parentBoosts = (
            parentCampaignEditorState?.boosts
            ?? []
        ).filter((boost) =>
            boost.operator !== 'contains'
        ).map((boost) => {
            const fieldId = fieldMapByKeyName?.[boost.field];

            return {
                ...boost,
                beaconBoost: fieldId ? beaconBoostFields.includes(fieldId) : false,
            };
        });

        const newSlot = {
            index: nextIndex,
            label: `Slot ${nextIndex + 1}`,
            positions: [],
            boosts: parentBoosts,
        };

        const updatedSlots = [...slots, newSlot];

        if (experimentLiveState !== 'EMPTY') {
            dispatch(setChildCampaignEditorFormAction('SLOTS', { slots: updatedSlots }, false));
        } else {
            dispatch(setParentCampaignEditorFormStateAction('SLOTS', { slots: updatedSlots }, false));
        }

        dispatch(setSlotSelectionStateAction({ type: 'CREATE_SLOT', activeSlotIndex: updatedSlots.length - 1 }));
    };

export const inheritSlotBoostRulesAction = (slotIndex: number): AppThunk =>
    (dispatch, getState) => {
        const { campaignEditorState: {
            experimentLiveState,
            childCampaignEditorFormState,
            currentCampaignIndex,
            parentCampaignEditorState
        },
            fieldsState: { beaconBoostFields, fieldMapByKeyName } } = getState();

        const currentCampaign = experimentLiveState !== 'EMPTY'
            ? childCampaignEditorFormState[currentCampaignIndex]
            : parentCampaignEditorState;

        const slots = currentCampaign?.slots ?? [];
        // `contains` boost rules are only supported at the campaign level, so slots don't inherit them
        const parentBoosts = (
            currentCampaign?.boosts
            ?? []
        ).filter((boost: Campaign['boosts'][number]) =>
            boost.operator !== 'contains'
        );
        const slot = slots[slotIndex];

        if (!slot) return;

        const createBoostKey = (boost: Campaign['boosts'][number]) => {
            const operand = Array.isArray(boost.operand)
                ? [...boost.operand].sort().join(',')
                : boost.operand ?? '';

            return [
                boost.field,
                boost.operator,
                boost.direction,
                operand
            ].join('|');
        };

        // Primary check: the stored hash (inheritable boosts only, kept in sync by the editor setters) avoids
        // the deep per-rule check when the slot already mirrors the campaign.
        if (getInheritableBoostsHash(slot.boosts) === currentCampaign?.boostsHash) return;

        const slotBoostSet = new Set((slot.boosts ?? []).map(createBoostKey));
        const boostsToAdd = parentBoosts
            .filter(
                (parentBoost: Campaign['boosts'][number]) =>
                    !slotBoostSet.has(createBoostKey(parentBoost))
            )
            .map((parentBoost: Campaign['boosts'][number]) => {
                const fieldId = fieldMapByKeyName?.[parentBoost.field];

                return {
                    ...parentBoost,
                    beaconBoost: fieldId ? beaconBoostFields.includes(fieldId) : false,
                };
            });

        if (boostsToAdd.length === 0) return;

        const updatedSlots = slots.map((s: Campaign['slots'][number], i: number) => {
            if (i === slotIndex) {
                return {
                    ...s,
                    boosts: [...(s.boosts ?? []), ...boostsToAdd]
                };
            }

            return s;
        });

        if (experimentLiveState !== 'EMPTY') {
            dispatch(setChildCampaignEditorFormAction('SLOTS', { slots: updatedSlots }, true));
        } else {
            dispatch(setParentCampaignEditorFormStateAction('SLOTS', { slots: updatedSlots }, true));
        }
    };

export const updateSlotRangeAction = (startRange: number, endRange?: number): AppThunk =>
    (dispatch, getState) => {
        const { campaignEditorState: {
            experimentLiveState,
            childCampaignEditorFormState,
            currentCampaignIndex,
            parentCampaignEditorState,
            slotSelectionState: { activeSlotIndex }
        } } = getState();

        const currentCampaign = experimentLiveState !== 'EMPTY'
            ? childCampaignEditorFormState[currentCampaignIndex]
            : parentCampaignEditorState;
        const slots = currentCampaign?.slots ?? [];

        const slotPositionMap: Record<number, number> = {};

        const updatedSlots = slots.map(
            (slot: Campaign['slots'][0], i: number) => {
                const updatedSlot =
                    i === activeSlotIndex
                        ? {
                            ...slot,
                            positions:
                                endRange !== undefined
                                    ? Array.from(
                                        { length: endRange - startRange + 1 },
                                        (_, idx) => idx + startRange,
                                    )
                                    : [startRange],
                        }
                        : slot;

                updatedSlot.positions?.forEach((position: number) => {
                    slotPositionMap[position] = i;
                });

                return updatedSlot;
            },
        );

        if (endRange !== undefined) {
            dispatch(setSlotSelectionStateAction({ type: 'CONFIRM_SLOT' }));
        }

        if (experimentLiveState !== 'EMPTY') {
            dispatch(setChildCampaignEditorFormAction('SLOTS', { slots: updatedSlots, slotPositionMap }, false));
        } else {
            dispatch(setParentCampaignEditorFormStateAction('SLOTS', { slots: updatedSlots, slotPositionMap }, false));
        }
    };
