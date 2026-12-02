import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';

export const SkeletonContainer = styled(Box)({
    width: '100%',
    height: '65vh',
    padding: '0px 24px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end'
});

export const SkeletonListItems = styled(Skeleton)({
    height: '48px',
    width: '100%',
    borderRadius: '4px'
});

export const SkeletonListItemsContainer = styled(Box)({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    width: '100%',
    marginBottom: '20px'
});
