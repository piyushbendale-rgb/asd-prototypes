import React from 'react';
import { SkeletonContainer, SkeletonButton } from '@/components/ui/application/website-selector/styles/WebsiteSelectorSkeleton.style';

const WebsiteSelectorSkeleton = (
    {
        loading,
        children
    }:
        {
            loading: boolean,
            children: React.ReactNode
        }
) => {
    if (loading) {
        return (
            <SkeletonContainer>
                <SkeletonButton variant='rectangular' width='198px' height='27px' />
                <SkeletonButton variant='rectangular' width='27px' height='27px' />
            </SkeletonContainer>
        );
    }
    return children;
};

export default WebsiteSelectorSkeleton;
