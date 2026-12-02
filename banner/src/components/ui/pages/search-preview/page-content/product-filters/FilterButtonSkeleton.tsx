import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';

const FilterButtonSkeleton: React.FC<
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
        return <Skeleton variant='rectangular' width='18px' height='18px' />;
    };

export default FilterButtonSkeleton;
