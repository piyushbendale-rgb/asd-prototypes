import theme from '@/components/theme';
import { styled } from '@mui/material';
import CommonButton from '@/components/ui/common/elements/input/Button/Index';

export const Button = styled(CommonButton)({
    color: theme.palette.primary.contrastText,
    backgroundColor: theme.palette.athos.custom03,
});
