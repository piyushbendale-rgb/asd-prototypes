import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';

export const SkeletonContainer = styled(Box)({
    gap: '15px',
    width: '100%',
    height: '611px',
    display: 'flex',
    alignSelf: 'stretch',
    padding: '0 15px 15px',
});

export const SkeletonMainBox = styled(Skeleton)({
    flexGrow: 1,
    display: 'flex',
    transform: 'none',
    borderRadius: '8px',
    boxSizing: 'border-box',
    background: theme.palette.greyColor.light2
});

export const SkeletonSideBoxContainer = styled(Box)({
    gap: '15px',
    width: '353px',
    display: 'flex',
    flexDirection: 'column'
});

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
