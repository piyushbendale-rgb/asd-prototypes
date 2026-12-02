import Box from '@/components/ui/common/elements/layout/Box';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';

const ProductPaginationSkeleton: React.FC<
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
        const repeatCount = 9;
        if (!loading) return <>{children}</>;
        return (
            <Box sx={{ display: 'flex', gap: '11.3px' }}>
                {
                    Array.from({ length: repeatCount }).map((_, index) => (
                        <Skeleton variant='rectangular' key={index} width='24px' height='24px' />
                    ))

                }
            </Box>
        );
    };

export default ProductPaginationSkeleton;
