import { styled } from '@mui/material';
import MuiGrid from '@/components/ui/common/elements/layout/Grid';

export const Grid = styled(MuiGrid)({
    width: '100%',
    margin: 0,
    '& > :first-of-type': {
        width: '100%',
        padding: '0 24px',
        '.MuiTableContainer-root': {
            maxHeight: 'calc(100vh - 368px)',
        }
    }
});
