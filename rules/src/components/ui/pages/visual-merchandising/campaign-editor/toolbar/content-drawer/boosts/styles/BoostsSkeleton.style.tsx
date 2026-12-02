import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    padding: '16px'
});

export const SkeletonContainer = styled(Box)({
    marginBottom: '10px',
    '& div': {
        marginBottom: '10px'
    },
    '& > span:nth-of-type(1)': {
        marginBottom: '10px',
    },
    '& > span:nth-of-type(2)': {
        marginBottom: '10px',
    },
    '& > span:nth-of-type(3)': {
        marginBottom: '10px',
    },
});

export const SkeletonTitleSection = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
});

export const CenteredSkeletonBox = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
});
