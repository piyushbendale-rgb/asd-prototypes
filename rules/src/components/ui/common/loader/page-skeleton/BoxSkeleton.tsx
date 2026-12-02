import Box from '@/components/ui/common/elements/layout/Box';
import { SkeletonTopBox } from '@/components/ui/common/loader/page-skeleton/styles/BoxSkeleton.style';

const BoxSkeleton = () => {
    return (
        <Box>
            <SkeletonTopBox />
        </Box>
    );
};

export default BoxSkeleton;
