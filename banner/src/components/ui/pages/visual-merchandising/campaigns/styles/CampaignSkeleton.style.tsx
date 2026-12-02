import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';

export const SkeletonButtonBox = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'justifyContent'
    }
)<
    {
        justifyContent?: string
    }
>(
    (
        {
            justifyContent
        }
    ) => (
        {
            gap: '16px',
            justifyContent,
            display: 'flex'
        }
    )
);

export const SkeletonContainer = styled(Box)({
    width: '100%',
    height: '65vh',
    display: 'flex',
    padding: '0px 24px',
    flexDirection: 'column'
});

export const SkeletonTabAndButton = styled(Box)({
    gap: '0px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start'
});

export const SkeletonTabAndButtonContainer = styled(Box)({
    display: 'flex',
    marginTop: '38px',
    justifyContent: 'space-between'
});

export const SkeletonButton = styled(Skeleton)({
    height: '47px',
    borderRadius: '4px',
    marginBottom: '14px'
});

export const SkeletonSearch = styled(Skeleton)({
    height: '40px',
    width: '517px',
    marginTop: '34px',
    borderRadius: '4px',
    marginBottom: '14px'
});
