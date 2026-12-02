import { styled } from '@mui/material';
import MuiIconButton from '@/components/ui/common/elements/input/Button/IconButton';

export const IconButton = styled(MuiIconButton)({
    float: 'right',
    margin: '16px',
    borderRadius: '8px',
    background: 'rgba(33, 150, 243, 0.12)',  //Not present in color pallette
    svg: {
        width: '16px',
        height: '16px'
    }
});
