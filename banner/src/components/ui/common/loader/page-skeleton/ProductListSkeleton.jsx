import React, { useMemo } from 'react';
import { ProductListContainer } from '@/components/ui/common/loader/page-skeleton/styles/Index.style';
import { ProductListItems } from '@/components/ui/common/loader/page-skeleton/styles/ProductListItems.style';

const skeletonCount = 36;

const ProductListSkeleton = () => {
    const skeletons = useMemo(() => Array.from({ length: skeletonCount }, (_, index) => index), []);

    return (
        <ProductListContainer>
            {skeletons.map((i) => (
                <ProductListItems key={i} />
            ))}
        </ProductListContainer>
    );
};

export default ProductListSkeleton;
