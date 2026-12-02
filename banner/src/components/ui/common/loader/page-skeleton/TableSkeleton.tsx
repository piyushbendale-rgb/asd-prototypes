import React from 'react';
import SkeletonList from '@/components/ui/common/loader/page-skeleton/SkeletonList';
import { SkeletonButton, SkeletonContainer } from '@/components/ui/common/loader/page-skeleton/styles/Index.style';

const TableSkeleton = () => {
    return (
        <SkeletonContainer>
            <SkeletonButton variant='rectangular' width='272px' />
            <SkeletonList />
        </SkeletonContainer>
    );
};

export default TableSkeleton;
