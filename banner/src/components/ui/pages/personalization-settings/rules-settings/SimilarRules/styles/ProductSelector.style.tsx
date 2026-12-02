import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const ProductListContainer = styled(Box)({
    overflow: 'auto',
    padding: '16px',
    borderRadius: '4px',
    margin: '0 32px 12px 32px',
    background: theme.palette.athos.custom04
});

export const TabContainer = styled(Box)({
    display: 'flex',
    padding: '12px 32px',
    marginBottom: '10px',
    justifyContent: 'space-between',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`
});
