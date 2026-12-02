import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import { SkeletonContainer } from '@/components/ui/pages/search-preview/toolbar/content-drawer/fields/styles/ToolbarFieldSkeleton.style';

const ToolbarFieldSkeleton: React.FC<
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
                <Skeleton variant='rectangular' />
            </SkeletonContainer>
        );
    };

export default ToolbarFieldSkeleton;
