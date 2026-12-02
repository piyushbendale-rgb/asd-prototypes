import React from 'react';
import SkeletonList from '@/components/ui/common/loader/page-skeleton/SkeletonList';
import { SkeletonButtonBox } from '@/components/ui/common/loader/page-skeleton/styles/AdminTableSkeleton.style';
import { SkeletonTab } from '@/components/ui/pages/data-connectors/data-sources/style/DataSourcesSkeleton.style';
import { SkeletonButton, SkeletonContainer } from '@/components/ui/common/loader/page-skeleton/styles/Index.style';

const DataSourcesSkeleton: React.FC<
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
                    <SkeletonTab>
                        <SkeletonButton variant='rectangular' />
                        <SkeletonButton variant='rectangular' />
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

export default DataSourcesSkeleton;
