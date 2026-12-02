import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';

export const SkeletonContainer = styled(Box)({
    marginBottom: '10px',
    '& div': {
        marginBottom: '10px',
    },
});

export const SkeletonSection = styled(Box)({
    '& > :first-of-type': {
        height: '28px',
        width: '117px',
        borderRadius: '4px',
        marginBottom: '12px',
    },
});

export const SkeletonLeftLongSection = styled(Skeleton)({
    height: '40px',
    width: '211px',
    borderRadius: '0',
});

export const SkeletonLongSection = styled(Skeleton)({
    height: '40px',
    width: '250px',
    borderRadius: '0',
    marginTop: '-12px',
});
