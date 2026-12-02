import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';

export const Container = styled(Box)({
    gap: '10px',
    width: '100%',
    padding: '16px',
    maxWidth: '100%',
    display: 'block',
    boxSizing: 'border-box',
    background: theme.palette.athos.custom08,
});

export const ButtonWrapper = styled(Box)({
    gap: '10px',
    float: 'right',
    display: 'flex',
    maxWidth: 'max-content',
});

export const ProductListContainer = styled(Box)({
    gap: '8px',
    clear: 'both',
    display: 'grid',
    maxWidth: '100%',
    boxSizing: 'border-box',
    justifyContent: 'center',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
});

export const ProductListItems = styled(Skeleton)({
    width: '100%',
    height: '350px',
    padding: '16px',
    transform: 'none',
    borderRadius: '8px',
    boxSizing: 'border-box',
    background: theme.palette.greyColor.light2,
});
