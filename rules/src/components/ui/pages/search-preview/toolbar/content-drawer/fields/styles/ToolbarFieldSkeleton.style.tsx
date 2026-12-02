import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const SkeletonContainer = styled(Box)({
    marginBottom: '10px',
    padding: '16px',
    '& span' : {
        width: '244px',
        height: '42px',
    },
});
