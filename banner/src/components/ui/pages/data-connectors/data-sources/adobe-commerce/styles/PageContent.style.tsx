import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Wrapper = styled(Box)({
    width: '100%',
    background: theme.palette.primary.contrastText
});
