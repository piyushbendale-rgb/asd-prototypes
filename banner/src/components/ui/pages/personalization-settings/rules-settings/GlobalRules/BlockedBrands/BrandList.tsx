import React from 'react';
import { useAppDispatch } from '@/store';
import Box from '@/components/ui/common/elements/layout/Box';
import { getPersonalizationSettingsProductDetailsAction } from '@/store/boost-admin/action';
import AddNewCard from '@/components/ui/pages/personalization-settings/rules-settings/AddNewCard';
import BrandCard from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BlockedBrands/BrandCard';

const BrandList: React.FC<
    {
        brands: string[];
        setBrands: (_brands: string[]) => void;
        error: boolean;
    }
> = (
    {
        brands,
        setBrands,
        error
    }
) => {
        const appDispatch = useAppDispatch();

        const handleBrandChange = (index: number, brand: string) => {
            const newBrands = [...brands];
            newBrands[index] = brand;
            appDispatch(getPersonalizationSettingsProductDetailsAction([brand]));
            setBrands(newBrands);
        };

        const handleAddNewBrand = (brand = '') => {
            setBrands([...brands, brand]);
        };

        const handleBrandDelete = (index: number) => {
            const newBrands = [...brands];
            newBrands.splice(index, 1);
            setBrands(newBrands);
        };

        return (
            <Box>
                <Box sx={{ display: 'flex', gap: '24px' }}>
                    {brands.map((brand, index) => (
                        <BrandCard
                            key={index}
                            brandId={brand}
                            onBrandChange={(brand: string) => handleBrandChange(index, brand)}
                            onBrandDelete={(indexParam?: number) => handleBrandDelete(indexParam ?? index)}
                        />
                    ))}
                    <AddNewCard error={error} onAddNew={() => handleAddNewBrand('')} />
                </Box>
            </Box>
        );
    };

export default BrandList;
