import React, { useState } from 'react';
import { RootState, useAppDispatch, useAppSelector } from '@/store';
import useKeyboardShortcutHandler from '@/hooks/useKeyboardShortcutHandler';
import { MaxSlotNameLabelCharLimit } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/constants';
import { setChildCampaignEditorFormAction, setParentCampaignEditorFormStateAction } from '@/store/campaign-editor/action';
import { SlotEditBox, SlotEditInput, SaveIcon, CancelIcon } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/slots/styles/EditableSlot.style';

const EditableSlot: React.FC<
    {
        label: string;
        slotIndex: number;
        setEditingSlotIndex: (_value: number | null) => void;
    }
> = (
    {
        label,
        slotIndex,
        setEditingSlotIndex
    }
) => {
        const {
            childCampaignEditorFormState,
            currentCampaignIndex,
            experimentLiveState,
            parentCampaignEditorState
        } = useAppSelector((state: RootState) => state.campaignEditorState);
        const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
        const slots = currentCampaign?.slots ?? [];
        const [editingLabel, setEditingLabel] = useState(label);
        const appDispatch = useAppDispatch();

        const handleClose = () => setEditingSlotIndex(null);

        const handleSave = async () => {
            const trimmedLabel = editingLabel.trim();

            if (!trimmedLabel || trimmedLabel === label) {
                handleClose();
                return;
            }

            const updatedSlots = slots.map((slot, index) =>
                index === slotIndex
                    ? {
                        ...slot,
                        label: trimmedLabel
                    }
                    : slot
            );

            if (experimentLiveState !== 'EMPTY') {
                await appDispatch(setChildCampaignEditorFormAction('SLOTS', { slots: updatedSlots }, false));
            } else {
                await appDispatch(setParentCampaignEditorFormStateAction('SLOTS', { slots: updatedSlots }, false));
            }

            handleClose();
        };

        const handleLabelKeyDown = useKeyboardShortcutHandler({
            bindings: [
                { key: 'Enter', handler: handleSave },
                { key: 'Escape', handler: handleClose }
            ]
        });

        return (
            <SlotEditBox>
                <SlotEditInput
                    value={editingLabel}
                    onChange={(e) => setEditingLabel(e.target.value)}
                    size="small"
                    variant="outlined"
                    autoFocus
                    inputProps={{ maxLength: MaxSlotNameLabelCharLimit }}
                    onKeyDown={handleLabelKeyDown}
                />

                <SaveIcon onClick={handleSave} />
                <CancelIcon onClick={handleClose} />
            </SlotEditBox>
        );
    };

export default EditableSlot;
