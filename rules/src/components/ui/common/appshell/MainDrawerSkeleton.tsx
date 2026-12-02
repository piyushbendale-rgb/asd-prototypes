import { SkeletonContainer, SkeletonSection, SkeletonTextBoxSection } from '@/components/ui/common/appshell/styles/MainDrawerSkeleton.style';

const MainDrawerSkeleton: React.FC<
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
        const repeatCount = 8;

        if (!loading) return <>{children}</>;
        return (
            <SkeletonContainer>
                <SkeletonSection>
                    {
                        Array.from({ length: repeatCount }).map((_, index) => (
                            <SkeletonTextBoxSection key={index} variant='rectangular' />
                        ))
                    }
                </SkeletonSection>
            </SkeletonContainer>
        );
    };

export default MainDrawerSkeleton;
