import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const AdminButton = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    width: '100%',
    justifyContent: 'space-between',
    'svg': {
        color: theme.palette.deepOrange.dark4,
        height: '18px',
        width: '18px'
    }
});
