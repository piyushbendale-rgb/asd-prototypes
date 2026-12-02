import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';

export const SkeletonContainer = styled(Box)({
    marginBottom: '10px',
});

export const SkeletonSection = styled(Box)({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
});

export const SkeletonTextBoxSection = styled(Skeleton)({
    height: '40px',
    width: '40px',
    marginTop: '20px',
});
