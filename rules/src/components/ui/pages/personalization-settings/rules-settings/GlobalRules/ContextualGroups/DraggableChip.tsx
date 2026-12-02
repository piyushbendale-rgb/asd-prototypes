import React from 'react';
import { CSS } from '@dnd-kit/utilities';
import { useAppDispatch } from '@/store';
import { useDraggable } from '@dnd-kit/core';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { ContextualGroupRule } from '@/models/PersonalizationSettingsContextualGroupings';
import { setCurrentSelectedGlobalContextualGroupAction, setFormAction } from '@/store/personalization-settings-contextual-groupings/action';
import { ChipBox, StyledChip } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ContextualGroups/styles/ContextualGroupsList.style';

const DraggableChip: React.FC<
    {
        id: string;
        rule: ContextualGroupRule;
        onDelete: () => void;
    }
> = (
    {
        id,
        rule,
        onDelete
    }
) => {
        const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
            id,
            data: rule,
        });
        const appDispatch = useAppDispatch();

        const openEditForm = (rule: string) => {
            if (rule) {
                appDispatch(setCurrentSelectedGlobalContextualGroupAction(rule));
                appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
            }
        };

        const style = {
            opacity: isDragging ? 0 : 1,
            transform: CSS.Transform.toString(transform),
            cursor: 'grab',
        };

        return (
            <Box ref={setNodeRef} style={style} {...attributes}>
                <StyledChip
                    key={rule.name}
                    label={
                        <ChipBox>
                            <Icons.DragIndicator {...listeners} sx={{ cursor: 'grab' }} />
                            {rule.name}
                        </ChipBox>
                    }
                    title={rule.name}
                    onClick={() => openEditForm(rule.name)}
                    onDelete={onDelete}
                    deleteIcon={<Icons.Close />}
                    size='small'
                />
            </Box>
        );
    };

export default DraggableChip;
