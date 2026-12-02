import { styled } from '@mui/material';
import MuiBox from '@/components/ui/common/elements/layout/Box';

export const Box = styled(MuiBox)({
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    '& > :first-of-type': {
        marginRight: '24px'
    }
});
