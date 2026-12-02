import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    width: '100%',
    display: 'flex',
    marginBottom: '10px',
    justifyContent: 'flex-end',
    color: theme.palette.athos.custom03
});
