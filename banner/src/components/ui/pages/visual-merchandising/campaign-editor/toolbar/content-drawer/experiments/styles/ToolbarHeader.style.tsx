import theme from '@/components/theme';
import { styled } from '@mui/material';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Title = styled(Typography)({
    padding: '8px 0',
    fontWeight: '700',
    marginBottom: '8px',
    color: theme.palette.primary.main
});
