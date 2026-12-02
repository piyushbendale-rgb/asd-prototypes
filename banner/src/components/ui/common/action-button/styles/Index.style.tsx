import theme from '@/components/theme';
import { styled } from '@mui/material';
import MuiButton from '@/components/ui/common/elements/input/Button/Index';

export const Button = styled(MuiButton,
    {
        shouldForwardProp: (prop) => prop !== 'textColor',
    }
)<
    {
        textColor?: string;
    }
>((
    {
        textColor
    }
) => (
    {
        padding: '0',
        height: 'auto',
        fontWeight: 400,
        color: textColor || theme.palette.athos.custom03,
        ':hover': {
            background: 'transparent',
            textDecoration: 'underline'
        }
    }
));

