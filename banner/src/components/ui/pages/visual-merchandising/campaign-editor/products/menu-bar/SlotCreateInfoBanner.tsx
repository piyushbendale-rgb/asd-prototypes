import React, { useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Button from '@/components/ui/common/elements/input/Button/Index';
import usePageKeyboardShortcuts from '@/hooks/usePageKeyboardShortcuts';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { fetchProductListAction } from '@/store/campaign-editor/product-action';
import { setSlotSelectionStateAction } from '@/store/campaign-editor/slot-action';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { MaxSlotsPositionAvailable } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/constants';
import { setChildCampaignEditorFormAction, setParentCampaignEditorFormStateAction, } from '@/store/campaign-editor/action';
import { Container, StepIndicators, Divider, MessageBox, ActionsButton, StepDivider, StepChip, DataChip, } from '@/components/ui/pages/visual-merchandising/campaign-editor/products/menu-bar/styles/SlotCreateInfoBanner.style';

export const SlotCreateInfoBanner: React.FC = () => {
    const {
        childCampaignEditorFormState,
        currentCampaignIndex,
        experimentLiveState,
        parentCampaignEditorState,
        slotSelectionState: { activeSlotIndex, phase, mode },
    } = useAppSelector((state: RootState) => state.campaignEditorState);
    const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const slots = currentCampaign?.slots ?? [];
    const activeSlot = slots[activeSlotIndex ?? 0];
    // On render save the original positions to revert
    const [originalPositions] = useState(activeSlot?.positions ?? []);
    const confirmedPositions = activeSlot?.positions ?? [];

    const occupiedProductPositions = (currentCampaign?.addedProducts ?? [])
        .filter(product => product.slotIndex !== activeSlot?.index)
        .map(product => product.position);
    const occupiedBannerPositions = (currentCampaign?.contents ?? [])
        .filter(content => content.config.slotIndex !== activeSlot?.index)
        .map(content => content.config.inlineIndex);
    const occupiedSlotPositions = (currentCampaign?.slots ?? [])
        .filter(slot => slot.index !== activeSlot?.index)
        .flatMap(slot => slot.positions ?? []);

    const blockedPositions = new Set([
        ...occupiedProductPositions,
        ...occupiedBannerPositions,
        ...occupiedSlotPositions,
    ]);

    const isCurrentSlotsBlocked = confirmedPositions.some(position => blockedPositions.has(position));

    const isOrphanPinnedProductOrBanner = () => {
        if (mode !== 'edit' || phase !== 'SLOT_SELECTION_CONFIRMED' || !activeSlot) return false;
        const newSet = new Set(confirmedPositions);
        const orphanedBanner = (currentCampaign?.contents ?? []).some(
            content => content.config?.slotIndex === activeSlot.index
                && content.config?.inlineIndex !== undefined
                && !newSet.has(content.config.inlineIndex)
        );
        const orphanedProduct = (currentCampaign?.addedProducts ?? []).some(
            product => product.slotIndex === activeSlot.index
                && !newSet.has(product.position)
        );
        return orphanedBanner || orphanedProduct;
    };
    const isSlotOrphaned = isOrphanPinnedProductOrBanner();

    const MaxProductPerSlotLimit = confirmedPositions.some((position) => position && position >= MaxSlotsPositionAvailable);

    const handleCancel = () => {
        // Update Previous Positions from the originalPositions state
        const updatedSlots =
            mode === 'create'
                ? slots.filter((_, index) => index !== activeSlotIndex)
                : mode === 'edit'
                    ? slots.map((slot, index) =>
                        index === activeSlotIndex
                            ? { ...slot, positions: originalPositions }
                            : slot
                    )
                    : slots;

        const slotPositionMap = updatedSlots.reduce<Record<number, number>>(
            (acc, slot, index) => {
                slot.positions?.forEach(position => {
                    acc[position] = index;
                });
                return acc;
            },
            {}
        );

        if (experimentLiveState !== 'EMPTY') {
            appDispatch(setChildCampaignEditorFormAction('SLOTS', { slots: updatedSlots, slotPositionMap }, false));
        } else {
            appDispatch(setParentCampaignEditorFormStateAction('SLOTS', { slots: updatedSlots, slotPositionMap }, false));
        }

        appDispatch(setSlotSelectionStateAction({ type: 'RESET_SLOT' }));
    };

    const handleConfirm = () => {
        // Fetch only for:
        // - create mode, or
        // - edit mode when positions changed
        const positionChanged = (originalPositions?.length ?? 0) !== activeSlot.positions.length;

        if (mode === 'create' || (mode === 'edit' && positionChanged)) {
            appDispatch(fetchProductListAction());
        }

        appDispatch(setSlotSelectionStateAction({ type: 'RESET_SLOT' }));
    };
    usePageKeyboardShortcuts({
        bindings: [
            {
                key: 'Escape',
                handler: handleCancel
            }
        ]
    });

    return (
        <Container selectionBlocked={
            isCurrentSlotsBlocked
            || isSlotOrphaned
            || (activeSlot?.positions?.length ?? 0) > 20
            || MaxProductPerSlotLimit
        }>
            <StepIndicators>
                <StepChip
                    size="small"
                    label={translations.campaignEditor!.slotCreateInfoSelectStep}
                    isActive={phase === 'SLOT_SELECTION_IN_PROGRESS'}
                    selectionBlocked={
                        isCurrentSlotsBlocked
                        || isSlotOrphaned
                        || (activeSlot?.positions?.length ?? 0) > 20
                        || MaxProductPerSlotLimit
                    }
                />

                <StepDivider>—</StepDivider>

                <StepChip
                    size="small"
                    label={translations.campaignEditor!.slotCreateInfoConfirmStep}
                    isActive={phase === 'SLOT_SELECTION_CONFIRMED'}
                    selectionBlocked={
                        isCurrentSlotsBlocked
                        || isSlotOrphaned
                        || (activeSlot?.positions?.length ?? 0) > 20
                        || MaxProductPerSlotLimit
                    }
                />
            </StepIndicators>
            <Divider />
            <MessageBox
                selectionBlocked={
                    isCurrentSlotsBlocked
                    || isSlotOrphaned
                    || (activeSlot?.positions?.length ?? 0) > 20
                    || MaxProductPerSlotLimit
                }
            >
                {(activeSlot?.positions?.length ?? 0) > 20
                    || MaxProductPerSlotLimit
                    || isSlotOrphaned
                    || isCurrentSlotsBlocked ? (
                    <>
                        <Icons.WarningOutlined />
                        <Typography>
                            {(activeSlot?.positions?.length ?? 0) > 20
                                ? translations.campaignEditor!.slotValidationMaxProductMessage
                                : MaxProductPerSlotLimit
                                    ? translations.campaignEditor!.MaxProductPerSlotLimit
                                    : isSlotOrphaned
                                        ? translations.campaignEditor!.slotCreateInfoOrphanedMessage
                                        : translations.campaignEditor!.slotCreateInfoBlockedMessage}
                        </Typography>
                    </>
                ) : (
                    <>
                        <Icons.CropOutlined />
                        <Typography>
                            {mode === 'create'
                                ? translations.campaignEditor!.slotCreateInfoInstruction
                                : translations.campaignEditor!.slotCreateInfoEditInstruction}
                        </Typography>

                        {phase === 'SLOT_SELECTION_CONFIRMED' && (
                            <DataChip
                                label={translations.campaignEditor!.slotCreateInfoProductsSelected.replace(
                                    '__productCount__',
                                    String(confirmedPositions.length)
                                )}
                            />
                        )}
                    </>
                )}
            </MessageBox>
            <ActionsButton
                isCompleted={phase === 'SLOT_SELECTION_CONFIRMED'}
                selectionBlocked={
                    isCurrentSlotsBlocked
                    || isSlotOrphaned
                    || (activeSlot?.positions?.length ?? 0) > 20
                    || MaxProductPerSlotLimit
                }
            >
                <Button
                    variant="outlined"
                    onClick={handleCancel}
                >
                    {translations.campaignEditor!.cancel}
                </Button>

                {phase === 'SLOT_SELECTION_CONFIRMED'
                    && (
                        <Button
                            variant="outlined"
                            onClick={() => handleConfirm()}
                            disabled={
                                isCurrentSlotsBlocked
                                || isSlotOrphaned
                                || (activeSlot?.positions?.length ?? 0) > 20
                                || MaxProductPerSlotLimit
                            }
                        >
                            {translations.campaignEditor!.slotCreateInfoCreateSlotLabel}
                        </Button>
                    )
                }
            </ActionsButton>
        </Container>
    );
};
