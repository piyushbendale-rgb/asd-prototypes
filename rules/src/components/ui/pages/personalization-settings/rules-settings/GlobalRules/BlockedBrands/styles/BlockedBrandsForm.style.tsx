import { styled } from '@mui/material';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const HelperTextBox = styled(Typography)({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    p: {
        padding: '0px 0px 10px 0px',
        marginTop: '0px'
    }
});
