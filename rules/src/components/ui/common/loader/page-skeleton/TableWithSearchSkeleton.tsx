import React from 'react';
import SkeletonList from '@/components/ui/common/loader/page-skeleton/SkeletonList';
import { SkeletonButton, SkeletonContainer, SkeletonSearchBox } from '@/components/ui/common/loader/page-skeleton/styles/Index.style';

const TableWithSearchSkeleton = () => {
    return (
        <SkeletonContainer sx={{ alignItems: 'unset' }}>
            <SkeletonButton variant='rectangular' width='272px' />
            <SkeletonSearchBox variant='rectangular' />
            <SkeletonList />
        </SkeletonContainer>
    );
};

export default TableWithSearchSkeleton;
