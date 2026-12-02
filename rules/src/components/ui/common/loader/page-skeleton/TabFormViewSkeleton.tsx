import React from 'react';
import SkeletonList from '@/components/ui/common/loader/page-skeleton/SkeletonList';
import { SkeletonButtonBox } from '@/components/ui/common/loader/page-skeleton/styles/AdminTableSkeleton.style';
import { SkeletonButton, SkeletonContainer } from '@/components/ui/common/loader/page-skeleton/styles/Index.style';

const TabFormViewSkeleton = () => {
    return (
        <SkeletonContainer sx={{ alignItems: 'flex-start' }}>
            <SkeletonButtonBox>
                <SkeletonButton variant='rectangular' width='150px' />
                <SkeletonButton variant='rectangular' width='150px' />
                <SkeletonButton variant='rectangular' width='150px' />
                <SkeletonButton variant='rectangular' width='150px' />
            </SkeletonButtonBox>
            <SkeletonList />
        </SkeletonContainer>
    );
};

export default TabFormViewSkeleton;
