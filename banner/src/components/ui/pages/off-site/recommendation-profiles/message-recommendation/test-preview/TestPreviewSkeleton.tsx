import Box from '@/components/ui/common/elements/layout/Box';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import { Container } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/test-preview/styles/TestPreviewSkeleton.style';

const TestPreviewSkeleton: React.FC<
    {
        loading: boolean;
        children?: React.ReactNode;
    }
> = (
    {
        loading,
        children
    }
) => {
        if (!loading) return children;

        return (
            <Container>
                <Box>
                    <Skeleton variant='rectangular' width={80} height={30} />
                    <Skeleton variant='rectangular' width={70} height={30} />
                </Box>
                <Box>
                    <Box>
                        <Skeleton variant='circular' width={12} height={12} />
                        <Skeleton variant='circular' width={12} height={12} />
                        <Skeleton variant='circular' width={12} height={12} />
                    </Box>
                </Box>
            </Container>
        );
    };

export default TestPreviewSkeleton;
