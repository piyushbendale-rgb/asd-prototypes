import { rectSortingStrategy, SortableContext, SortableContextProps, verticalListSortingStrategy, } from '@dnd-kit/sortable';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors, DndContextProps, MouseSensor } from '@dnd-kit/core';

const DragAndDrop: React.FC<
    DndContextProps &
    SortableContextProps &
    {
        layout: 'list' | 'grid',
        children: React.ReactNode
    }
> = (
    {
        items,
        layout,
        onDragEnd,
        children,
    }
) => {
        const sensors = useSensors(useSensor(MouseSensor), useSensor(PointerSensor));

        return (
            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={onDragEnd}
            >
                <SortableContext
                    items={items}
                    strategy={layout === 'list' ? verticalListSortingStrategy : rectSortingStrategy}
                >
                    {children}
                </SortableContext>
            </DndContext>
        );
    };

export default DragAndDrop;

