import { styled } from '@mui/material';
import theme from '@/components/theme';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';

export const SkeletonSideBox = styled(Skeleton)({
    display: 'flex',
    width: '100%',
    height: '143px',
    transform: 'none',
    borderRadius: '8px',
    boxSizing: 'border-box',
    background: theme.palette.greyColor.light2
});

export const SkeletonTopBox = styled(SkeletonSideBox)({
    display: 'block',
    height: '80px',
    margin: '0 15px 15px',
    width: 'calc(100% - 30px)'
});
