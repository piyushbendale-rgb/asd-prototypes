import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';

export const SkeletonSectionlabel = styled(Skeleton)({
    height: '28px',
    width: '220px',
    margin: '8px 20px',
    borderRadius: '4px',
});

export const Skeletonlabel = styled(Skeleton)({
    height: '18px',
    width: '220px',
    borderRadius: '4px'
});

export const Skeletonfeature = styled(Skeleton)({
    height: '46px',
    width: '100%',
    borderRadius: '4px'
});

export const FeatureSection = styled(Box)({
    gap: '24px',
    display: 'flex',
    margin: '8px 20px',
    alignItems: 'center',
    justifyContent: 'space-between',
});

export const FeatureStack = styled(Box)({
    display: 'flex',
    margin: '8px 20px',
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'space-between',
});

export const FeatureButtonSection = styled(Box)({
    display: 'flex',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
    '& > div:nth-of-type(2)': {
        display: 'flex',
        justifyContent: 'space-between',
        gap: '20px'
    }
});

export const SkeletonContainer = styled(Box)({
    width: '100%',
    margin: '24px',
    minWidth: '920px',
    overflowX: 'auto',
    maxWidth: '1440px',
    borderRadius: '4px',
    border: `1px solid ${theme.palette.athos.custom07}`
});

export const SkeletonButton = styled(Skeleton)({
    height: '47px',
    marginBottom: '14px',
    borderRadius: '4px',
    marginLeft: 'auto',
});
