import React from 'react';
import { SkeletonContainer, SkeletonListItems } from '@/components/ui/application/top-nav/notifications/styles/NotificationSkeleton.style';

const NotificationSkeleton: React.FC<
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
        const repeatCount = 6;

        if (!loading) return <>{children}</>;
        return (
            <>
                {
                    Array.from({ length: repeatCount }).map((_, index) => (
                        <SkeletonContainer key={index}>
                            <SkeletonListItems></SkeletonListItems>
                            <SkeletonListItems width='500px'></SkeletonListItems>
                        </SkeletonContainer>
                    ))
                }
            </>
        );
    };

export default NotificationSkeleton;
