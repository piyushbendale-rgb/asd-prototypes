import React from 'react';
import { SkeletonBox, SkeletonContainer, SkeletonButton } from '@/components/ui/pages/dashboard/styles/DashboardSkeleton.style';

const DashboardSkeleton: React.FC<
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
                    <SkeletonBox>
                        <SkeletonButton variant='rectangular' width='50%' />
                        <SkeletonButton variant='rectangular' width='50%' />
                        <SkeletonButton variant='rectangular' width='50%' />
                        <SkeletonButton variant='rectangular' width='50%' />
                    </SkeletonBox>
                    <SkeletonBox>
                        <SkeletonButton variant='rectangular' width='50%' />
                        <SkeletonButton variant='rectangular' width='50%' />
                    </SkeletonBox>
                    <SkeletonBox>
                        <SkeletonButton variant='rectangular' width='50%' />
                        <SkeletonButton variant='rectangular' width='50%' />
                    </SkeletonBox>
                </SkeletonContainer>
            );
        }
        return <>{children}</>;
    };

export default DashboardSkeleton;
