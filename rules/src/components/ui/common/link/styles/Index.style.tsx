import { styled, Box as MuiBox } from '@mui/material';

export const Container = styled(MuiBox,
    {
        shouldForwardProp: (prop) => prop !== 'showIcon' && prop !== 'showUnderline' && prop !== 'isMultiLine',
    }
)<
    {
        showIcon?: boolean;
        showUnderline?: boolean;
        isMultiLine?: boolean;
    }
>((
    {
        showIcon,
        showUnderline,
        isMultiLine
    }
) => (
    {
        display: 'flex',
        ...(showIcon && {
            svg: {
                width: '15px',
                height: 'inherit',
                margin: '0 0 -3px 5px',
                '&: hover': {
                    opacity: '0.8'
                }
            }
        }),
        ...(showUnderline && {
            textDecorationLine: 'underline',
        }),
        ...(isMultiLine && {
            overflow: 'hidden',
            WebkitLineClamp: 2,
            display: '-webkit-box',
            textOverflow: 'ellipsis',
            WebkitBoxOrient: 'vertical',
        })
    }
));
