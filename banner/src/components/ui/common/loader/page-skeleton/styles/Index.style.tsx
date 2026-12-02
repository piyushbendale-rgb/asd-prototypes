import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';

export const SkeletonContainer = styled(Box)({
    width: '100%',
    height: '65vh',
    display: 'flex',
    padding: '0px 24px',
    alignItems: 'flex-end',
    flexDirection: 'column',
});

export const SkeletonButton = styled(Skeleton)({
    height: '47px',
    marginLeft: 'auto',
    borderRadius: '4px',
    marginBottom: '14px',
});

export const SkeletonSearchBox = styled(Skeleton)({
    width: '519px',
    height: '48px',
    margin: '8px 0',
    borderRadius: '4px'
});

export const ProductListContainer = styled(Box)({
    gap: '8px',
    display: 'grid',
    maxWidth: '100%',
    boxSizing: 'border-box',
    justifyContent: 'center',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
});
