import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import { SkeletonSection, SkeletonContainer } from '@/components/ui/pages/search-preview/toolbar/content-drawer/sources/styles/ToolbarSourcesSkeleton.style';

const ToolbarSourcesSkeleton: React.FC<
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
        if (!loading) return <>{children}</>;
        return (
            <SkeletonContainer>
                <SkeletonSection>
                    <Skeleton variant='rectangular' height='21px' width='81px' />
                    <Skeleton variant='rectangular' height='56px' width='244px' />
                </SkeletonSection>

                <SkeletonSection>
                    <Skeleton variant='rectangular' height='21px' width='91px' />
                    <Skeleton variant='rectangular' height='56px' width='244px' />
                </SkeletonSection>

                <SkeletonSection>
                    <Skeleton variant='rectangular' height='21px' width='48px' />
                    <Skeleton variant='rectangular' height='36px' width='244px' />
                </SkeletonSection>

                <SkeletonSection>
                    <Skeleton variant='rectangular' height='21px' width='126px' />
                    <Skeleton variant='rectangular' height='36px' width='244px' />
                </SkeletonSection>

                <SkeletonSection>
                    <Skeleton variant='rectangular' height='21px' width='145px' />
                    <Skeleton variant='rectangular' height='36px' width='244px' />
                </SkeletonSection>
                {
                    Array.from({ length: 2 }).map((_, index) => (
                        <SkeletonSection key={index}>
                            <Skeleton variant='rectangular' height='21px' width='69px' />
                            <Skeleton variant='rectangular' height='36px' width='244px' />
                        </SkeletonSection>
                    ))
                }
            </SkeletonContainer>
        );
    };

export default ToolbarSourcesSkeleton;
