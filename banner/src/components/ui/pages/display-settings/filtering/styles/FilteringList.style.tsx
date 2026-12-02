import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    padding: '5px 18px 8px',
    '.MuiTableContainer-root': {
        maxHeight: 'calc(100vh - 312px)'
    }
});
