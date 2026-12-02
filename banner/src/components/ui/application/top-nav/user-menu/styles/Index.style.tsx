import { styled } from '@mui/material';
import theme from '@/components/theme';
import CommonAvatar from '@/components/ui/common/elements/data-display/Avatar';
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
        cursor: 'pointer',
        backgroundColor: active ? theme.palette.deepPurple.accent1 : 'inherit',
    }
));

export const Avatar = styled(CommonAvatar)({
    width: 32,
    height: 32,
    fontSize: '12px',
    color: theme.palette.primary.contrastText,
    backgroundColor: theme.palette.athos.custom03,
});
