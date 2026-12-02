import React from 'react';
import { SkeletonContainer } from '@/components/ui/common/loader/page-skeleton/styles/Index.style';
import { MarketingSkeleton } from '@/components/ui/common/loader/page-skeleton/styles/MarketingPageSkeleton.style';

const MarketingPageSkeleton = () => {
    return (
        <SkeletonContainer>
            <MarketingSkeleton variant='rectangular' />
        </SkeletonContainer>
    );
};

export default MarketingPageSkeleton;
