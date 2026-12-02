import React from 'react';
import { Wrapper, ProductListItems } from '@/components/ui/pages/on-site/recommendation-profiles/products/product-list/styles/ProductListSkeleton.style';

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
        <Wrapper>
            {Array(9).fill(0).map((_, index) => (
                <ProductListItems key={index} />
            ))}
        </Wrapper>
    );
};

export default ProductListSkeleton;
