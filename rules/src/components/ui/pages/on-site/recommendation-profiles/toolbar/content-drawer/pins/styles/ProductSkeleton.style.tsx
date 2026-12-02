import { styled } from '@mui/material';
import Grid from '@/components/ui/common/elements/layout/Grid';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';

export const ProductSkeletonList = styled(Skeleton)({
    width: '100%',
    padding: '8px',
    height: '170px',
    margin: '8px 0 0 0',
    borderRadius: '4px',
    boxSizing: 'border-box'
});

export const ProductListContainer = styled(Grid)({
    width: '100%',
    display: 'flex',
    flexWrap: 'wrap',
    flexDirection: 'row'
});
