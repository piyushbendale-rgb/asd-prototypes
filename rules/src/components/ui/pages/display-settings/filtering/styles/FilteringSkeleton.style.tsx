import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const SkeletonTab = styled(Box)({
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    width: '100%',
    gap: 16,
    '& > span': {
        marginLeft: 0,
    }
});

export const SkeletonDropdown = styled(Box)({
    width: '100%',
    '& > :first-of-type': {
        height: '40px',
        marginBottom: '15px',
        borderRadius: '4px'
    }
});
