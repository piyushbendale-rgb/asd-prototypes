import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const PageContentContainer = styled(Box)({
    width: '100%',
    margin: '15px 24px',
    borderTop: `1px solid ${theme.palette.athos.custom08}`
});
