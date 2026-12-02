import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const PageContainer = styled(Box)({
    width: '100%',
    '& > :first-of-type': {
        width: 'auto',
        margin: '0 24px',
        borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    }
});
