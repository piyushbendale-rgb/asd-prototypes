import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const SliderHandle = styled(Box)(({ theme }) => ({
    zIndex: 2,
    cursor: 'grab',
    borderRadius: '50%',
    position: 'absolute',
    backgroundColor: theme.palette.athos.custom03,
    '&:active': {
        cursor: 'grabbing'
    },
}));
