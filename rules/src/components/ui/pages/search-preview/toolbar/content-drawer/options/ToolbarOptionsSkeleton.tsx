import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import { SkeletonTextSection, SkeletonAdminSection, SkeletonSection, SkeletonTextBoxSection, SkeletonContainer } from '@/components/ui/pages/search-preview/toolbar/content-drawer/options/styles/ToolbarOptionsSkeleton.style';

const ToolbarOptionsSkeleton: React.FC<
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
        const repeatCount = 5;

        if (!loading) return <>{children}</>;
        return (
            <SkeletonContainer>
                <SkeletonSection>
                    <Skeleton variant='rectangular' width='81px' height='21px' />
                    <SkeletonTextSection variant='rectangular' />
                </SkeletonSection>

                <SkeletonSection>
                    <Skeleton variant='rectangular' width='81px' height='21px' />
                    {
                        Array.from({ length: repeatCount }).map((_, index) => (
                            <SkeletonTextBoxSection key={index} variant='rectangular' />
                        ))
                    }
                </SkeletonSection>

                <SkeletonAdminSection>
                    <Skeleton variant='rectangular' width='116px' height='21px' />
                    <Skeleton variant='rectangular' width='81px' height='21px' />
                    <Skeleton variant='rectangular' width='244px' height='54px' />
                </SkeletonAdminSection>

                <SkeletonSection>
                    <Skeleton variant='rectangular' width='153px' height='21px' />
                    <SkeletonTextSection variant='rectangular' />
                    <SkeletonTextBoxSection variant='rectangular' />
                </SkeletonSection>
            </SkeletonContainer>
        );
    };

export default ToolbarOptionsSkeleton;
