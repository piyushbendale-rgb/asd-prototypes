import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Title = styled(Typography)({
    fontSize: '14px',
    fontWeight: '500',
    display: 'inline-block',
    color: theme.palette.primary.main
});

export const RecommendationHeader = styled(Box)({
    gap: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    button: {
        padding: '0 16px'
    }
});
