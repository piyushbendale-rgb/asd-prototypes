import { styled } from '@mui/material/styles';
import { Checkbox as MuiCheckbox } from '@mui/material';

export const StyledCheckbox = styled(MuiCheckbox, {
    shouldForwardProp: (prop) => prop !== 'error' && prop !== 'isEditing'
})<
    {
        error?: boolean
        isEditing?: boolean
    }
>((
    {
        theme,
        error,
        isEditing
    }
) => ({
    ...(isEditing && {
        opacity: 0.7,
        pointerEvents: 'none'
    }),
    svg: {
        width: '18px',
        height: '18px'
    },
    ...(error && {
        color: theme.palette.red.dark2,
        '&.Mui-checked': {
            color: theme.palette.red.dark2,
        },
    }),
}));
