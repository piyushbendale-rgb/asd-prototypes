import React from 'react';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import SkeletonList from '@/components/ui/common/loader/page-skeleton/SkeletonList';
import { SkeletonButtonBox } from '@/components/ui/common/loader/page-skeleton/styles/AdminTableSkeleton.style';
import { SkeletonButton, SkeletonContainer } from '@/components/ui/common/loader/page-skeleton/styles/Index.style';
import { SkeletonTab, SkeletonDropdown } from '@/components/ui/pages/display-settings/filtering/styles/FilteringSkeleton.style';

const FilteringSkeleton: React.FC<
    {
        loading: boolean;
        children: React.ReactNode;
    }
> = (
    {
        loading,
        children
    }
) => {
        if (loading) {
            return (
                <SkeletonContainer>
                    <SkeletonDropdown>
                        <Skeleton variant='rectangular' width='280px' />
                    </SkeletonDropdown>
                    <SkeletonTab>
                        <SkeletonButton variant='rectangular' width='112px' />
                        <SkeletonButton variant='rectangular' width='135px' />
                    </SkeletonTab>
                    <SkeletonButtonBox>
                        <SkeletonButton variant='rectangular' width='154px' />
                    </SkeletonButtonBox>
                    <SkeletonList />
                </SkeletonContainer>
            );
        }
        return <>{children}</>;
    };

export default FilteringSkeleton;
