import React from 'react';
import { useFormikContext } from 'formik';
import { FormData } from '@/components/ui/pages/on-site/bundle-profiles/RecommendationForm';
import SeedProduct from '@/components/ui/pages/on-site/bundle-profiles/products/menubar/SeedProduct';
import BrandSelector from '@/components/ui/pages/on-site/bundle-profiles/products/menubar/BrandSelector';
import DynamicSelector from '@/components/ui/pages/on-site/bundle-profiles/products/menubar/DynamicSelector';
import ProductSelector from '@/components/ui/pages/on-site/bundle-profiles/products/menubar/ProductSelector';
import CategorySelector from '@/components/ui/pages/on-site/bundle-profiles/products/menubar/CategorySelector';
import SearchTermSelector from '@/components/ui/pages/on-site/bundle-profiles/products/menubar/SearchTermSelector';

const Menubar: React.FC<{}> = () => {

    const { values } = useFormikContext<FormData>();

    return (
        <>
            {
                values.recType !== 'hand-picked-bundle'
                    && values.recType !== 'session-bundle'
                    && values.trendingType !== 'site'
                    ?
                    <>
                        {/* TODO: create enum of trendingType and customType to avoid hardcoding  */}
                        {values.trendingType === 'brand' && <BrandSelector />}
                        {values.customType === 'dynamic' && <DynamicSelector />}
                        {values.trendingType === 'category' && <CategorySelector />}
                        {values.recType === 'search-cross-sell-bundle' && <SearchTermSelector />}
                        {!values.customType
                            && values.recType !== 'search-cross-sell-bundle'
                            && !['site', 'brand', 'category'].includes(values.trendingType || '')
                            && <ProductSelector />
                        }
                        {!values.customType
                            && values.recType !== 'search-cross-sell-bundle'
                            && !['site', 'brand', 'category'].includes(values.trendingType || '')
                            && <SeedProduct />
                        }
                    </> : null
            }
        </>
    );
};

export default Menubar;
