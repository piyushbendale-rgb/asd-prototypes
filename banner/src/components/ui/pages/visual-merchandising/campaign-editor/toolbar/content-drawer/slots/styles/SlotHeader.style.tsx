import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const SlotAccordion = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'open'
})<
    {
        open?: boolean,
    }
>(
    (
        {
            open
        }
    ) => ({
        cursor: 'pointer',
        display: 'inline-flex',
        transition: 'transform 0.3s ease',
        transform: open ? 'rotate(0deg)' : 'rotate(180deg)',
        '& svg': {
            width: '16px',
            height: '16px',
            color: theme.palette.primary.main
        },
    })
);

export const DeleteIconWrapper = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'disabled'
})<
    {
        disabled?: boolean,
    }
>(
    (
        {
            disabled
        }
    ) => ({
        opacity: disabled ? 0.5 : 1,
        cursor: disabled ? 'not-allowed' : 'pointer',
        display: 'inline-flex',
        '& svg': {
            color: theme.palette.dev.custom03
        }
    })
);

export const Header = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'hasError'
    }
)<
    {
        hasError?: boolean
    }
>(
    (
        {
            hasError
        }
    ) => (
        {
            width: '100%',
            padding: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: `1px solid ${theme.palette.athos.custom08}`,
            ...(hasError && {
                borderTop: `3px solid ${theme.palette.red.dark2}`
            }),
            'div': {
                gap: '8px',
                display: 'flex',
                alignItems: 'center'
            },
            '> div:first-of-type': {
                width: '100%',
            },
            '> div:first-of-type > div:last-of-type': {
                gap: '4px',
                display: 'flex',
                alignItems: 'center'
            },
            'p': {
                gap: '4px',
                fontWeight: 400,
                display: 'flex',
                fontSize: '12px',
                alignItems: 'center',
                color: theme.palette.athos.custom02
            },
            'svg': {
                width: '16px',
                height: '16px',
                cursor: 'pointer'
            },
            '> div:last-of-type > svg:first-of-type': {
                color: theme.palette.primary.main
            },
            '&&& .MuiOutlinedInput-root': {
                width: '100%',
                height: '26px',
                marginLeft: '8px',
                marginRight: '12px',
                'fieldset': {
                    border: `1px solid ${theme.palette.black.light4}`
                }
            },
            'button': {
                padding: '0px',
            },
            '& .MuiFormHelperText-root': {
                left: 8,
                bottom: 0,
                margin: 0,
                fontSize: '12px',
                lineHeight: '14px',
                position: 'absolute'
            },
        }
    )
);

export const CircleIcons = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'backgroundColor'
    }
)<
    {
        backgroundColor?: string,

    }
>(
    (
        {
            backgroundColor
        }
    ) => (
        {
            width: '20px',
            height: '20px',
            display: 'flex',
            borderRadius: '50%',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: alpha(backgroundColor || theme.palette.secondary.main, 0.1),
            '& span':
            {
                lineHeight: 1,
                fontWeight: 500,
                fontSize: '12px',
                color: backgroundColor || theme.palette.secondary.main
            },
        }
    )
);
