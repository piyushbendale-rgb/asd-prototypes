import React from 'react';
import { SkeletonContainer, SkeletonListItems, SkeletonIcon } from '@/components/ui/application/page-header/styles/BreadcrumbsSkeleton.style';

const BreadcrumbsSkeleton: React.FC<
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
                    <SkeletonIcon></SkeletonIcon>
                    <SkeletonListItems></SkeletonListItems>
                    <SkeletonListItems width="200px"></SkeletonListItems>
                </SkeletonContainer>
            );
        }
        return children;
    };

export default BreadcrumbsSkeleton;
