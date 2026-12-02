import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import { SkeletonSection, SkeletonContainer, SkeletonLeftLongSection, SkeletonLongSection } from '@/components/ui/pages/search-preview/facet-drawer/styles/ContentSkeleton.style';

const ContentSkeleton: React.FC<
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
    const repeatCount = 5;
    const repeatContainer = 2;

    if (!loading) return <>{children}</>;
    return (
      <SkeletonContainer>
        <SkeletonSection>
          <Skeleton />
          {
            Array.from({ length: repeatCount }).map((_, index) => (
              <SkeletonLongSection key={index} />
            ))
          }
          <SkeletonLeftLongSection />
        </SkeletonSection>

        {
          Array.from({ length: repeatContainer }).map((_, index) => (
            <SkeletonSection key={index}>
              <Skeleton />
              {
                Array.from({ length: repeatCount }).map((_, index) => (
                  <SkeletonLongSection key={index} />
                ))
              }
              <SkeletonLeftLongSection />
            </SkeletonSection>
          ))
        }
      </SkeletonContainer>
    );
  };

export default ContentSkeleton;
