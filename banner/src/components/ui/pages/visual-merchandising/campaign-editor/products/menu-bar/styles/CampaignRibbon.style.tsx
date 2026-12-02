import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';

export const Container = styled(Box)({
    gap: '10px',
    display: 'flex',
    justifyContent: 'flex-end',
    '& button': {
        width: '40px',
        height: '40px',
        display: 'flex',
        borderRadius: '4px',
        alignItems: 'center',
        justifyContent: 'center',
        background: theme.palette.athos.custom08,
        svg: {
            width: '18px'
        },
        '&:hover': {
            background: theme.palette.athos.custom08,
        },
        '&.Mui-disabled': {
            background: theme.palette.athos.custom08,
            svg: {
                fill: theme.palette.black.light,
                path: {
                    fill: theme.palette.black.light,
                    stroke: theme.palette.black.light
                }
            }
        }
    }
});

export const PreviewMode = styled(Box)({
    gap: '10px',
    padding: '5.5px 15px',
    borderLeft: `1px solid ${theme.palette.athos.custom08}`,
    '& > div': {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '10px'
    },
    '& > p': {
        color: theme.palette.athos.custom02,
        fontSize: '11px',
        fontWeight: '400',
        textAlign: 'center'
    },
});

export const PinMode = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'toShow',
    }
)<
    {
        toShow: boolean,
    }
>((
    {
        theme,
        toShow,
    }
) => (
    {
        gap: '10px',
        padding: toShow ? '5.5px 15px' : '0',
        border: toShow ? `1px solid ${theme.palette.athos.custom08}` : 'none',
        borderLeft: `1px solid ${theme.palette.athos.custom08}`,
        borderTop: 'none',
        borderBottom: 'none',
        '& > div': {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '10px'
        },
        '& > p': {
            color: theme.palette.athos.custom02,
            fontSize: '11px',
            fontWeight: '400',
            textAlign: 'center'
        },
    }
));

export const PinIconBox = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    '& div:nth-of-type(1)': {
        'button': {
            borderTopRightRadius: 0,
            borderBottomRightRadius: 0,
            svg: {
                transform: 'rotatey(180deg)'
            }
        }
    },
    '& div:nth-of-type(2)': {
        'button': {
            borderTopLeftRadius: 0,
            borderBottomLeftRadius: 0,
        }
    },
});


export const PinIcon = styled(IconButton,
    {
        shouldForwardProp: (prop) => prop !== 'isSelected'
    }
)<
    {
        isSelected?: boolean

    }
>(
    (
        {
            isSelected
        }
    ) => (
        {
            background: isSelected ? `${theme.palette.primary.main} !important` : theme.palette.primary.contrastText,
            svg: {
                fill: isSelected ? theme.palette.primary.contrastText : theme.palette.primary.main,
            }
        }
    )
);

export const FlagIcon = styled(IconButton,
    {
        shouldForwardProp: (prop) => prop !== 'isPreview'
    }
)<
    {
        isPreview?: boolean

    }
>(
    (
        {
            isPreview
        }
    ) => (
        {
            background: isPreview ? `${theme.palette.primary.main} !important` : theme.palette.primary.contrastText,
            svg: {
                fill: isPreview ? theme.palette.primary.contrastText : theme.palette.primary.main,
            }
        }
    )
);
