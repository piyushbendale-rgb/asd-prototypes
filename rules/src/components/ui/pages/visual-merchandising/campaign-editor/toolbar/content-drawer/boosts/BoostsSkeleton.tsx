import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import { CenteredSkeletonBox, SkeletonTitleSection, SkeletonContainer, Container } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/boosts/styles/BoostsSkeleton.style';

const BoostsSkeleton: React.FC<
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
            <Container>
                <SkeletonContainer>
                    <SkeletonTitleSection gap={'1px'}>
                        <Skeleton variant='rectangular' height='24px' width='89px' />
                        <Skeleton variant='rectangular' height='24px' width='140px' />
                    </SkeletonTitleSection>
                    <Skeleton variant='rectangular' height='24px' width='194px' />
                    <Skeleton variant='rectangular' height='52px' width='100%' />
                    <Skeleton variant='rectangular' height='52px' width='100%' />
                    <CenteredSkeletonBox>
                        <Skeleton variant='rectangular' height='28px' width='176px' />
                    </CenteredSkeletonBox>
                </SkeletonContainer>
                <SkeletonContainer>
                    <SkeletonTitleSection>
                        <Skeleton variant='rectangular' height='24px' width='89px' />
                    </SkeletonTitleSection>
                    <Skeleton variant='rectangular' height='24px' width='194px' />
                    <Skeleton variant='rectangular' height='52px' width='100%' />
                    <CenteredSkeletonBox>
                        <Skeleton variant='rectangular' height='28px' width='176px' />
                    </CenteredSkeletonBox>
                </SkeletonContainer>
            </Container>
        );
    };

export default BoostsSkeleton;
