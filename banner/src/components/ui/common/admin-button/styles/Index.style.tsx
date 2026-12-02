import { styled } from '@mui/material/styles';
import MuiButton from '@/components/ui/common/elements/input/Button/Index';

export const Button = styled(MuiButton)(({ theme }) => ({
    color: theme.palette.pink.accent4,
    borderColor: theme.palette.pink.accent4,
    '&:hover': {
        color: theme.palette.primary.main,
        borderColor: theme.palette.primary.main,
    }
}));
