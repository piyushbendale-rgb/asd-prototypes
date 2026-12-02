import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';

export const SkeletonContainer = styled(Box)({
    width: '100%',
    display: 'flex',
    justifyContent: 'flex-start'
});

export const SkeletonListItems = styled(Skeleton)({
    height: '34px',
    width: '100px',
    marginRight: '8px',
    borderRadius: '4px',
});

export const SkeletonIcon = styled(Skeleton)({
    width: '22px',
    height: '34px',
    marginRight: '8px',
    borderRadius: '100px',
});
