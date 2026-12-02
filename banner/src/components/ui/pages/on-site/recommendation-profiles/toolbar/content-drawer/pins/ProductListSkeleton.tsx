import React from 'react';
import { ProductSkeletonList, ProductListContainer } from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/pins/styles/ProductSkeleton.style';

const ProductListSkeleton = (
    {
        loading,
        children
    }:
        {
            loading: boolean,
            children: React.ReactNode
        }
) => {
    if (!loading) return <>{children}</>;
    return (
        <ProductListContainer>
            {Array(9).fill(0).map((_, index) => (
                <ProductSkeletonList
                    key={index}
                    variant="rectangular"
                />
            ))}
        </ProductListContainer>
    );
};

export default ProductListSkeleton;
