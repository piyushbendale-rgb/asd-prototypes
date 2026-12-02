import type React from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import { FooterBox } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/styles/ProductDetailsSkeleton.style';

const ProductDetailsSkeleton: React.FC<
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
      <Box display='flex' flexDirection='column' gap={2} padding={2}>
        <Skeleton variant='text' width={120} height={40} />
        {/* Product Image and Title */}
        <Box display='flex' alignItems='flex-start' gap={2}>
          <Skeleton variant='rectangular' width={100} height={120} />
          <Box flex={1}>
            <Skeleton variant='text' width='60%' height={30} />
            <Skeleton variant='text' width='80%' height={20} />
            <Skeleton variant='text' width='70%' height={20} />
          </Box>
        </Box>

        {/* Brand */}
        <Box>
          <Skeleton variant='text' width={80} height={20} />
          <Skeleton variant='text' width={120} height={25} />
        </Box>

        {/* Categories */}
        <Box>
          <Skeleton variant='text' width={100} height={20} />
          <Box display='flex' gap={1} flexWrap='wrap' mt={1}>
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} variant='rectangular' width={100} height={30} />
            ))}
          </Box>
        </Box>

        {/* Why this position box */}
        <FooterBox>
          <Skeleton variant='text' width='40%' height={24} />
          <Skeleton variant='text' width='90%' height={20} />
          <Skeleton variant='text' width='95%' height={20} />
          <Skeleton variant='text' width='80%' height={20} />
        </FooterBox>
      </Box>
    );
  };

export default ProductDetailsSkeleton;
