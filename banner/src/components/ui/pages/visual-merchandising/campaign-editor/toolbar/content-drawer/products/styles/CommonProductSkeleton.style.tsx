import { styled } from '@mui/material';
import Grid from '@/components/ui/common/elements/layout/Grid';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';

export const SkeletonList = styled(Skeleton)({
    width: '100%',
    height: '80px',
    borderRadius: '4px',
    margin: '8px 6px 0px 6px',
});

export const ProductSkeletonList = styled(Skeleton)({
    width: '346px',
    padding: '8px',
    height: '170px',
    margin: '8px 0 0 0',
    borderRadius: '4px',
    boxSizing: 'border-box',
});

export const ProductListContainer = styled(Grid)({
    display: 'flex',
    flexWrap: 'wrap',
    flexDirection: 'row',
    width: 'Calc(100% + 8px)',
});
