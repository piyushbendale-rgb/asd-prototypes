import type React from 'react';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import { SkeletonTextSection, SkeletonAdminSection, SkeletonSectionHeader, SkeletonSection, SkeletonTextBoxSection, SkeletonContainer } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/styles/SkeletonContentDrawer.style';

const SkeletonContentDrawer: React.FC<
    {
        loading: boolean,
        children: React.ReactNode
    }
> = (
    {
        loading,
        children
    }
) => {
        const repeatCount = 2;

        if (!loading) return <>{children}</>;
        return (
            <SkeletonContainer>
                <SkeletonSectionHeader>
                    <Skeleton variant='rectangular' width='200px' height='40px' />
                    <Skeleton variant='rectangular' width='40px' height='40px' />
                </SkeletonSectionHeader>

                <SkeletonSection>
                    <Skeleton variant='rectangular' width='150px' height='21px' />
                    {
                        Array.from({ length: repeatCount }).map((_, index) => (
                            <SkeletonTextBoxSection key={index} variant='rectangular' />
                        ))
                    }
                </SkeletonSection>

                <SkeletonAdminSection>
                    <Skeleton variant='rectangular' width='116px' height='21px' />
                    <Skeleton variant='rectangular' width='250px' height='21px' />
                    <Skeleton variant='rectangular' width='350px' height='40px' />
                </SkeletonAdminSection>

                <SkeletonSection>
                    <Skeleton variant='rectangular' width='153px' height='21px' />
                    <SkeletonTextSection variant='rectangular' />
                    <SkeletonTextBoxSection variant='rectangular' />
                </SkeletonSection>

                <SkeletonSection>
                    <Skeleton variant='rectangular' width='150px' height='21px' />
                    {
                        Array.from({ length: repeatCount }).map((_, index) => (
                            <SkeletonTextBoxSection key={index} variant='rectangular' />
                        ))
                    }
                </SkeletonSection>

                <SkeletonAdminSection>
                    <Skeleton variant='rectangular' width='116px' height='21px' />
                    <Skeleton variant='rectangular' width='250px' height='21px' />
                    <Skeleton variant='rectangular' width='350px' height='40px' />
                </SkeletonAdminSection>

                <SkeletonSection>
                    <Skeleton variant='rectangular' width='153px' height='21px' />
                    <SkeletonTextSection variant='rectangular' />
                    <SkeletonTextBoxSection variant='rectangular' />
                </SkeletonSection>
            </SkeletonContainer>
        );
    };

export default SkeletonContentDrawer;
