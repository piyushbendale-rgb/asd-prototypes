import React from 'react';
import theme from '@/components/theme';
import { useDroppable } from '@dnd-kit/core';
import Box from '@/components/ui/common/elements/layout/Box';

const DroppableBox: React.FC<
    {
        id: number;
        children: React.ReactNode
    }
> = (
    {
        id,
        children
    }
) => {
        const { setNodeRef, isOver } = useDroppable({
            id,
        });

        const style = {
            transition: 'background-color 0.2s ease-in-out',
            border: isOver ? `2px solid ${theme.palette.athos.custom11}` : 'none',
            borderRadius: '8px',
            borderStyle: isOver ? 'dashed' : 'none',
        };

        return (
            <Box ref={setNodeRef} style={style}>
                {children}
            </Box>
        );
    };

export default DroppableBox;
