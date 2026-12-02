import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';

export const SkeletonContainer = styled(Box)({
    width: '100%',
    padding: '20px',
    borderBottom: '1px solid #e5e5e5', //TODO: Color is not in palette
});

export const SkeletonListItems = styled(Skeleton)({
    height: '34px',
    width: '200px',
    marginRight: '8px',
    borderRadius: '4px',
});
