import React from 'react';
import { DragEndEvent } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import Box from '@/components/ui/common/elements/layout/Box';
import DragAndDrop from '@/components/ui/common/drag-and-drop/Index';
import { CategoryRule } from '@/models/PersonalizationSettingsCategoryRules';
import AddNewCard from '@/components/ui/pages/personalization-settings/rules-settings/AddNewCard';
import BoostedCategoryCard from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/CategoryRules/BoostedCategoryCard';

const BoostedCategoryList: React.FC<
    {
        categories: CategoryRule['boosted'];
        setCategories: (_categories: CategoryRule['boosted']) => void;
        error: boolean;
    }
> = (
    {
        categories,
        setCategories,
        error,
    }
) => {
        const handleReorder = (event: DragEndEvent) => {
            const { active, over } = event;
            if (!over || active.id === over.id) return;
            const activeIndex = Number(active.id);
            const overIndex = Number(over.id);
            const updatedOrder = arrayMove(categories, activeIndex, overIndex);
            setCategories(updatedOrder);
        };

        const handleCategoryChange = (index: number, category: CategoryRule['boosted'][0]) => {
            const newCategories = [...categories];
            newCategories[index] = category;
            setCategories(newCategories);
        };

        const handleAddNewCategory = () => {
            setCategories([...categories, { id: '', min: 1, max: 1 }]);
        };

        const handleCategoryDelete = (index: number) => {
            const newCategories = [...categories];
            newCategories.splice(index, 1);
            setCategories(newCategories);
        };

        return (
            <Box sx={{ display: 'flex', gap: '16px' }}>
                <DragAndDrop
                    items={categories.map((_, index) => ({ id: index.toString() }))}
                    onDragEnd={handleReorder}
                    layout="grid"
                >
                    {categories.map((category, index) => (
                        <BoostedCategoryCard
                            key={index}
                            category={category}
                            sortableId={index.toString()}
                            onCategoryChange={(category: CategoryRule['boosted'][0]) => handleCategoryChange(index, category)}
                            onCategoryDelete={(indexParam?: number) => handleCategoryDelete(indexParam ?? index)}
                            selectedCategories={categories}
                        />
                    ))}
                </DragAndDrop>
                <AddNewCard error={error} onAddNew={() => handleAddNewCategory()} />
            </Box>
        );
    };

export default BoostedCategoryList;
