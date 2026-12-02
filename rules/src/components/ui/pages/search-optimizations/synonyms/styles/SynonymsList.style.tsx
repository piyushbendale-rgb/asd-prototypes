import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    padding: '0 18px',
    '.MuiTableContainer-root': {
        maxHeight: 'calc(100vh - 435px)',
        '@media(max-width: 1020px)': {
            maxHeight: 'calc(100vh - 455px)',
        },
    }
});
