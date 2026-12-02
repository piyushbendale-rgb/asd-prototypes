import React, { useMemo } from 'react';
import { SkeletonButton } from '@/components/ui/common/loader/page-skeleton/styles/Index.style';
import { ProductListContainer, ProductListItems, Container, ButtonWrapper } from '@/components/ui/common/loader/page-skeleton/styles/ProductListExperimentSkeleton.style';

const skeletonCount = 36;

const ProductListSkeleton = () => {
    const skeletons = useMemo(() => Array.from({ length: skeletonCount }, (_, index) => index), []);

    return (
        <Container>
            <ButtonWrapper>
                <SkeletonButton variant='rectangular' width='50px' />
                <SkeletonButton variant='rectangular' width='50px' />
                <SkeletonButton variant='rectangular' width='50px' />
            </ButtonWrapper>
            <ProductListContainer>
                {skeletons.map((i) => (
                    <ProductListItems key={i} />
                ))}
            </ProductListContainer>
        </Container>
    );
};

export default ProductListSkeleton;
