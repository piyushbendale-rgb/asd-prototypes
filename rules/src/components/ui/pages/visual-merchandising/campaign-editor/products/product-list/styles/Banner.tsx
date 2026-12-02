import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Container = styled(Box)({
    position: 'relative',
    '& > div': {
        borderRadius: '4px',
        margin: '0 0 10px 10px',
        background: theme.palette.primary.contrastText
    }
});

export const FooterTitle = styled(Typography)({
    padding: '8px',
    fontSize: '14px',
    fontWeight: '400',
    position: 'relative',
    color: theme.palette.primary.main,
});
