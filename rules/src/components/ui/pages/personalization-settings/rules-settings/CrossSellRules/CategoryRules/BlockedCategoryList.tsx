import React from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import { CategoryRule } from '@/models/PersonalizationSettingsCategoryRules';
import AddNewCard from '@/components/ui/pages/personalization-settings/rules-settings/AddNewCard';
import BlockedCategoryCard from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/CategoryRules/BlockedCategoryCard';

const BlockedCategoryList: React.FC<
    {
        categories: CategoryRule['blocked'];
        setCategories: (_categories: CategoryRule['blocked']) => void;
        error: boolean;
    }
> = (
    {
        categories,
        setCategories,
        error,
    }
) => {
        const handleCategoryChange = (index: number, category: CategoryRule['blocked'][0]) => {
            const newCategories = [...categories];
            newCategories[index] = category;
            setCategories(newCategories);
        };

        const handleAddNewCategory = () => {
            setCategories([...categories, '']);
        };

        const handleCategoryDelete = (index: number) => {
            const newCategories = [...categories];
            newCategories.splice(index, 1);
            setCategories(newCategories);
        };

        return (
            <Box sx={{ display: 'flex', gap: '16px' }}>
                {categories.map((category, index) => (
                    <BlockedCategoryCard
                        key={index}
                        category={category}
                        onCategoryChange={(category: CategoryRule['blocked'][0]) => handleCategoryChange(index, category)}
                        onCategoryDelete={(indexParam?: number) => handleCategoryDelete(indexParam ?? index)}
                    />
                ))}
                <AddNewCard error={error} onAddNew={() => handleAddNewCategory()} />
            </Box>
        );
    };

export default BlockedCategoryList;
