import React from 'react';
import SkeletonList from '@/components/ui/common/loader/page-skeleton/SkeletonList';
import { SkeletonButtonBox } from '@/components/ui/common/loader/page-skeleton/styles/AdminTableSkeleton.style';
import { SkeletonButton, SkeletonContainer } from '@/components/ui/common/loader/page-skeleton/styles/Index.style';

const AdminTableSkeleton = () => {
    return (
        <SkeletonContainer>
            <SkeletonButtonBox>
                <SkeletonButton variant='rectangular' width='210px' />
                <SkeletonButton variant='rectangular' width='178px' />
                <SkeletonButton variant='rectangular' width='52px' />
            </SkeletonButtonBox>
            <SkeletonList />
        </SkeletonContainer>
    );
};

export default AdminTableSkeleton;
