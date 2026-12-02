import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';

const PageSkeleton: React.FC<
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
        if (!loading) return <>{children}</>;

        return (
            <Skeleton variant="rectangular" width="720px" height="350px" sx={{ borderRadius: 1 }} />
        );
    };

export default PageSkeleton;
