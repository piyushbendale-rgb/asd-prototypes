import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import List from '@/components/ui/common/elements/data-display/List/Index';

export const Container = styled(Box)({
    height: 'auto',
    borderTop: `2px solid ${alpha(theme.palette.red.darkContrastText, 0.8)}`
});

export const NavList = styled(List)({
    '&& a': {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        '&:hover': {
            backgroundColor: theme.palette.black.light4,
        },
        '@media (max-height: 720px)': {
            svg: {
                transform: 'scale(0.8)'
            }
        },
    }
});

