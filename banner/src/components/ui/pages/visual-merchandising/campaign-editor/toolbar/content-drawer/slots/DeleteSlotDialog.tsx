import React from 'react';
import { AddedProducts } from '@/models/Campaign';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { setSlotSelectionStateAction } from '@/store/campaign-editor/slot-action';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import { setChildCampaignEditorFormAction, setParentCampaignEditorFormStateAction, setTabValidationStateAction } from '@/store/campaign-editor/action';

const DeleteSlotDialog: React.FC<
    {
        slotIndex: number | null;
        openDialog: boolean;
        setOpenDialog: React.Dispatch<React.SetStateAction<boolean>>
        setOpenSlots: React.Dispatch<React.SetStateAction<Record<number, boolean>>>
    }
> = (
    {
        slotIndex,
        openDialog,
        setOpenDialog,
        setOpenSlots
    }
) => {
        const {
            childCampaignEditorFormState,
            currentCampaignIndex,
            experimentLiveState,
            parentCampaignEditorState,
        } = useAppSelector((state: RootState) => state.campaignEditorState);
        const [loading, setLoading] = React.useState(false);
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
        const { addedProducts, addedProductIdsToSlotIndexMap, slots, contents } = currentCampaign;

        const handleClose = () => setOpenDialog(false);

        const handleDeleteField = async () => {
            setLoading(true);
            const updatedAddedProducts = addedProducts.filter((product: AddedProducts) => product.slotIndex !== slotIndex);
            const updatedAddedProductsSet = new Set(updatedAddedProducts.map(({ code }) => code));
            const updatedAddedProductIdsToSlotIndexMap = { ...addedProductIdsToSlotIndexMap, };

            for (const key in updatedAddedProductIdsToSlotIndexMap) {
                if (!updatedAddedProductsSet.has(key)) {
                    delete updatedAddedProductIdsToSlotIndexMap[key];
                }
            }
            const updatedContents = contents.filter((banner) => banner.config.slotIndex !== slotIndex);

            const { updatedSlots, slotPositionMap } = slots.reduce(
                (acc, slot, index) => {
                    if (index === slotIndex) return acc;
                    const updatedSlotIndex = acc.updatedSlots.length;
                    slot.positions?.forEach((position: number) => {
                        acc.slotPositionMap[position] = updatedSlotIndex;
                    });
                    acc.updatedSlots.push(slot);
                    return acc;
                },
                {
                    updatedSlots: [] as typeof slots,
                    slotPositionMap: {} as Record<number, number>,
                }
            );

            setOpenSlots(prev =>
                Object.fromEntries(updatedSlots.map(slot => [slot.index, prev[slot.index]]))
            );

            if (experimentLiveState !== 'EMPTY') {
                await appDispatch(setChildCampaignEditorFormAction('SLOTS', {
                    slots: updatedSlots,
                    addedProducts: updatedAddedProducts,
                    addedProductIdsToSlotIndexMap: updatedAddedProductIdsToSlotIndexMap,
                    contents: updatedContents,
                    slotPositionMap
                }, true));
            } else {
                await appDispatch(setParentCampaignEditorFormStateAction('SLOTS', {
                    slots: updatedSlots,
                    addedProducts: updatedAddedProducts,
                    addedProductIdsToSlotIndexMap: updatedAddedProductIdsToSlotIndexMap,
                    contents: updatedContents,
                    slotPositionMap
                }, true));
            }
            appDispatch(setSlotSelectionStateAction({ type: 'RESET_SLOT' }));

            if (updatedSlots.length === 0) {
                appDispatch(setTabValidationStateAction(CampaignEditorSettingsTypes.SLOTS, false));
            }

            setLoading(false);
            handleClose();
        };

        return (
            <DeleteDialog
                loading={loading}
                openDialog={openDialog}
                handleClose={handleClose}
                handleAction={handleDeleteField}
                title={translations.campaignEditor!.deleteDialogTitle}
                disagreeText={translations.campaignEditor!.deleteDialogCancelLabel}
                agreeText={translations.campaignEditor!.deleteDialogActionButtonDeleteLabel}
                confirmationText={translations.campaignEditor!.deleteDialogContentConfirmationText.replace('__slotLabel__', slotIndex !== null ? slots[slotIndex]?.label : 'Slot')}
            />
        );
    };

export default DeleteSlotDialog;
