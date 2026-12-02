import theme from '@/components/theme';
import { styled } from '@mui/material';
import Alert from '@/components/ui/common/elements/feedback/Alert';

export const AlertBox = styled(Alert)({
    width: '100%',
    background: 'rgba(239, 108, 0, 0.08)',
    color: theme.palette.athos.main,
    fontSize: '14px',
});
