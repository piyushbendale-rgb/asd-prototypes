import React, { useState } from 'react';
import { Campaign } from '@/models/Campaign';
import { RootState, useAppSelector } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { slotVariationsColors } from '@/store/campaign-editor/slice';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MenuAction from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/slots/MenuAction';
import EditableSlot from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/slots/EditableSlot';
import { CircleIcons, DeleteIconWrapper, Header, SlotAccordion } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/slots/styles/SlotHeader.style';

const SlotHeader: React.FC<
    {
        setDeleteSlotIndex: (_index: number) => void;
        setOpenSlots: React.Dispatch<React.SetStateAction<Record<number, boolean>>>;
        openSlots: Record<number, boolean>;
        slot: Campaign['slots'][number],
        index: number
        hasError?: boolean
    }
> = (
    {
        setDeleteSlotIndex,
        setOpenSlots,
        openSlots,
        slot,
        index,
        hasError
    }
) => {
        const { slotSelectionState: { mode, activeSlotIndex } } = useAppSelector((state: RootState) => state.campaignEditorState);
        const [editingSlotIndex, setEditingSlotIndex] = useState<number | null>(null);
        const handleToggleSlot = (slotIndex: number) => {

            if (!openSlots[slotIndex] && slot.positions[0] >= 0) {
                const element = document?.querySelector(`[data-item-index="${slot.positions[0]}"]`);
                element?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                });
            }

            setOpenSlots(prev => {
                const next = Object.fromEntries(
                    Object.keys(prev).map(key => [key, false])
                );
                return {
                    ...next,
                    [slotIndex]: !prev[slotIndex]
                };
            });
        };

        return (
            <Header hasError={hasError}>
                <Box>
                    <CircleIcons backgroundColor={slotVariationsColors[slot.index]}>
                        <span> {slot.index + 1}</span>
                    </CircleIcons>
                    {
                        editingSlotIndex === index ? (
                            <EditableSlot
                                label={slot.label}
                                slotIndex={index}
                                setEditingSlotIndex={setEditingSlotIndex} />
                        ) : (
                            <Box>
                                <Typography>{slot.label}</Typography>
                            </Box>
                        )
                    }
                </Box>

                {editingSlotIndex === index ? null : (
                    <Box>
                        <MenuAction
                            slot={slot}
                            slotIndex={index}
                            setEditingSlotIndex={setEditingSlotIndex}
                        />
                        <SlotAccordion
                            open={openSlots[slot.index]}
                            onClick={() => handleToggleSlot(slot.index)}>
                            <Icons.KeyboardArrowUpOutlined />
                        </SlotAccordion>
                        <DeleteIconWrapper
                            disabled={mode !== null && slot.index !== activeSlotIndex}
                            onClick={() => {
                                if (mode !== null && slot.index !== activeSlotIndex) return;
                                setDeleteSlotIndex(index);
                            }}
                        >
                            <Icons.DoDisturbOnOutlined />
                        </DeleteIconWrapper>
                    </Box>
                )}

            </Header>
        );
    };

export default SlotHeader;
