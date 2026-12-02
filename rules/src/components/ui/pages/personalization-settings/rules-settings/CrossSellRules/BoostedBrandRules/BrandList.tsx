import React from 'react';
import { DragEndEvent } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import Box from '@/components/ui/common/elements/layout/Box';
import DragAndDrop from '@/components/ui/common/drag-and-drop/Index';
import { BrandRule } from '@/models/PersonalizationSettingsBrandRules';
import AddNewCard from '@/components/ui/pages/personalization-settings/rules-settings/AddNewCard';
import BrandCard from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/BoostedBrandRules/BrandCard';

const BrandList: React.FC<
    {
        brands: BrandRule['boosted'];
        setBrands: (_brands: BrandRule['boosted']) => void;
        error: boolean;
    }
> = (
    {
        brands,
        setBrands,
        error,
    }
) => {
        const handleReorder = (event: DragEndEvent) => {
            const { active, over } = event;
            if (!over || active.id === over.id) return;
            const activeIndex = Number(active.id);
            const overIndex = Number(over.id);
            const updatedOrder = arrayMove(brands, activeIndex, overIndex);
            setBrands(updatedOrder);
        };

        const handleBrandChange = (index: number, brand: BrandRule['boosted'][0]) => {
            const newBrands = [...brands];
            newBrands[index] = brand;
            setBrands(newBrands);
        };

        const handleAddNewBrand = () => {
            setBrands([...brands, { id: '', min: 1, max: 1 }]);
        };

        const handleBrandDelete = (index: number) => {
            const newBrands = [...brands];
            newBrands.splice(index, 1);
            setBrands(newBrands);
        };

        return (
            <Box sx={{ display: 'flex', gap: '16px' }}>
                <DragAndDrop
                    items={brands.map((_, index) => ({ id: index.toString() }))}
                    onDragEnd={handleReorder}
                    layout="grid"
                >
                    {brands.map((brand, index) => (
                        <BrandCard
                            key={index}
                            brand={brand}
                            sortableId={index.toString()}
                            onBrandChange={(brand: BrandRule['boosted'][0]) => handleBrandChange(index, brand)}
                            onBrandDelete={(indexParam?: number) => handleBrandDelete(indexParam ?? index)}
                            selectedBrands={brands}
                        />
                    ))}
                </DragAndDrop>
                <AddNewCard error={error} onAddNew={() => handleAddNewBrand()} />
            </Box>
        );
    };

export default BrandList;
