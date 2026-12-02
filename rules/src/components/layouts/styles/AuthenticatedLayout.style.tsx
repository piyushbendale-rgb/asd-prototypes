import theme from '@/components/theme';
import { Box, styled } from '@mui/material';

export const Main = styled(Box)(
    {
        flexGrow: 1,
        left: '72px',
        paddingBottom: 0,
        marginRight: '72px',
        position: 'relative',
        [theme.breakpoints.down('tabmin')]: {
            width: '900px'
        },
    }
);
