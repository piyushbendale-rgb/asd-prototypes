import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';

export const SkeletonContainer = styled(Box)({
    marginBottom: '10px',
    padding: '16px'
});

export const SkeletonSectionHeader = styled(Box)({
    display: 'flex',
    marginBottom: '20px',
    justifyContent: 'space-between'

});
export const SkeletonAdminSection = styled(Box)({
    marginBottom: '10px',
    '& > :nth-of-type(1)': {
        marginBottom: '6px',
    },
    '& > span:nth-of-type(2)': {
        marginBottom: '6px',
    },
});

export const SkeletonSection = styled(Box)({
    marginBottom: '20px',
});

export const SkeletonTextSection = styled(Skeleton)({
    height: '54px',
    width: '244px',
    marginTop: '10px',
});

export const SkeletonTextBoxSection = styled(Skeleton)({
    height: '30px',
    width: '350px',
    marginTop: '10px',
});
