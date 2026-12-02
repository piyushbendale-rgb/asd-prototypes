import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';

export const Wrapper = styled(Box)({
    gap: '10px',
    width: '100%',
    display: 'flex',
    flexWrap: 'wrap'
});

export const ProductListItems = styled(Skeleton)({
    width: '32.5%',
    height: '150px',
    transform: 'none',
    borderRadius: '8px',
    boxSizing: 'border-box',
    background: theme.palette.greyColor.light2
});
