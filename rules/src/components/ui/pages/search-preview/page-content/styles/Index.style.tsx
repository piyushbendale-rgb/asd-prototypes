import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const PageContentLayout = styled(Box)({
    width: '100%',
    overflow: 'auto',
    padding: '16px 24px',
    height: 'calc(100vh - 65px)',
    background: theme.palette.athos.custom12
});

export const FeatureLayout = styled(Box)({
    width: '100%',
    display: 'flex',
    height: 'calc(100vh - 65px)',
});
