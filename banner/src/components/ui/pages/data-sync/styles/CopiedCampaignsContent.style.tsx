import { styled } from '@mui/material';
import theme from '@/components/theme';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Title = styled(Typography)({
    fontWeight: 600,
    fontSize: '16px',
    padding: '8px 0px',
    lineHeight: '24px',
    margin: '13px 24px',
    fontStyle: 'normal',
    color: theme.palette.text.primary,
});
