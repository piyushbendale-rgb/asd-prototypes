import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    width: '100%',
    display: 'flex',
    minHeight: '100vh',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    '@media(max-height: 700px)': {
        alignItems: 'center',
    }
});
