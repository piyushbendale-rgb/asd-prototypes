import Box from '@/components/ui/common/elements/layout/Box';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import { Container } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/styles/IntegrationInstructionsSkeleton.style';

const IntegrationInstructionsSkeleton: React.FC<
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
            </Container>
        );
    };

export default IntegrationInstructionsSkeleton;
