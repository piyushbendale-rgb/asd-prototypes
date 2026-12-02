import theme from '@/components/theme';
import { styled } from '@mui/material';
import CommonIconButton from '@/components/ui/common/elements/input/Button/IconButton';

export const IconButton = styled(CommonIconButton,
    {
        shouldForwardProp: (prop) => prop !== 'active',
    }
)<
    {
        active?: boolean;
    }
>((
    {
        active
    }
) => (
    {
        backgroundColor: active ? theme.palette.deepPurple.accent1 : 'inherit',
    }
));
