import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Title = styled(Box)({
    padding: '16px',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    '& > p': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '150%',
        marginBottom: '16px',
        color: theme.palette.primary.main
    }
});
