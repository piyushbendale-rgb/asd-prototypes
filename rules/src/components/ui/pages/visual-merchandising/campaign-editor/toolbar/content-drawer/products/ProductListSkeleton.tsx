import React from 'react';
import { ProductSkeletonList, ProductListContainer } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/products/styles/CommonProductSkeleton.style';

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
