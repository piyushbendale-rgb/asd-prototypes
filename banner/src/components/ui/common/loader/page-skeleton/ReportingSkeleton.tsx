import Box from '@/components/ui/common/elements/layout/Box';
import { SkeletonContainer, SkeletonMainBox, SkeletonSideBox, SkeletonSideBoxContainer, SkeletonTopBox } from '@/components/ui/common/loader/page-skeleton/styles/ReportingSkeleton.style';

const ReportingSkeleton = () => {
  return (
    <Box>
      <SkeletonTopBox />
      <SkeletonContainer>
        <SkeletonMainBox />
        <SkeletonSideBoxContainer>
          <SkeletonSideBox />
          <SkeletonSideBox />
          <SkeletonSideBox />
          <SkeletonSideBox />
        </SkeletonSideBoxContainer>
      </SkeletonContainer>
      <SkeletonContainer>
        <SkeletonMainBox />
      </SkeletonContainer>
    </Box>
  );
};

export default ReportingSkeleton;
