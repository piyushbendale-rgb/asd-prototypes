import { styled } from '@mui/material';
import theme from '@/components/theme';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';

export const ProductListItems = styled(Skeleton)({
    width: '100%',
    height: '200px',
    padding: '16px',
    transform: 'none',
    borderRadius: '8px',
    boxSizing: 'border-box',
    background: theme.palette.greyColor.light2,
});
