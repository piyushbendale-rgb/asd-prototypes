import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const BrandListContainer = styled(Box)({
    padding: '24px 12px',
    marginBottom: '12px',
    background: theme.palette.athos.custom04,
    overflow: 'auto'
});
