import theme from '@/components/theme';
import { styled } from '@mui/material';
import CommonButton from '@/components/ui/common/elements/input/Button/Index';

export const Button = styled(CommonButton)({
    marginRight: '8px',
    backgroundColor: theme.palette.red.dark2,
    color: `${theme.palette.primary.contrastText} !important`,
    '&:hover': {
        backgroundColor: theme.palette.red.dark2
    }
});
