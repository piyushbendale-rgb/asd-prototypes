import theme from '@/components/theme';
import { styled } from '@mui/material';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const ErrorTypo = styled(Typography)({
    textAlign: 'end',
    fontSize: '12px',
    fontWeight: 400,
    margin: '0 32px 10px 0',
    color: theme.palette.red.dark2
});
