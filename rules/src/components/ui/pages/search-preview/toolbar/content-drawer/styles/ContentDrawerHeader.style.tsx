import theme from '@/components/theme';
import { styled } from '@mui/material';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Title = styled(Typography)({
    fontWeight: '500',
    padding: '20px 16px',
    color: theme.palette.primary.main,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`
});

export const SubTitle = styled(Typography)({
    padding: '16px',
    fontSize: '14px',
    fontWeight: '400',
    whiteSpace: 'normal',
    color: theme.palette.athos.custom02,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`
});
