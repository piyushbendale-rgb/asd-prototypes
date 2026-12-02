import { styled } from '@mui/material';
import theme from '@/components/theme';
import TextField from '@/components/ui/common/elements/input/TextField';

export const ProductSearch = styled(TextField)({
    flexGrow: 1,
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '24px',
    
    svg: {
        fill: theme.palette.blueGrey.light
    }
});
