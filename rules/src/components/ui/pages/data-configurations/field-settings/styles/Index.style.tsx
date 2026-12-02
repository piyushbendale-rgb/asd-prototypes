import { styled } from '@mui/material';
import MuiGrid from '@/components/ui/common/elements/layout/Grid';

export const Grid = styled(MuiGrid)({
    width: '100%',
    margin: '0',
    '& div[data-automationtestid="page-header"]': {
        padding: '15px 24px 5px'
    }
});
