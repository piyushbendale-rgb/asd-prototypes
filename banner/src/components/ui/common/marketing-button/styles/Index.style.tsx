import { styled } from '@mui/material/styles';
import MuiButton from '@/components/ui/common/elements/input/Button/Index';

export const Button = styled(MuiButton)(({ theme }) => ({
    color: theme.palette.athos.custom05,
    borderColor: theme.palette.athos.custom05,
    svg: {
        path: {
            fill: theme.palette.athos.custom05
        }
    }
}));
