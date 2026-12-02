import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const SkeletonContainer = styled(Box)({
    marginBottom: '10px',
    padding: '16px'
});

export const SkeletonSection = styled(Box)({
    marginBottom: '10px',
    '& > :nth-of-type(1)': {
        marginBottom: '12px',
    },
});
