import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    width: '100%',
    minHeight: 'calc(100vh - 176px)',
    background: theme.palette.dev.custom05,
    '& > :first-of-type': {
        width: 'auto',
        margin: '0 24px',
    }
});
