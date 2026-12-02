import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';

export const SkeletonContainer = styled(Box)({
    gap: '9px',
    display: 'flex',
    justifyContent: 'space-between',
});

export const SkeletonButton = styled(Skeleton)({
    height: '47px',
    borderRadius: '4px',
    marginBottom: '14px',
});
