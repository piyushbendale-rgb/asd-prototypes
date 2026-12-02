import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'open' && prop !== 'variantType'
})<
    {
        open?: boolean
        variantType?: string
    }
>((
    {
        open = false,
        variantType = 'SAVE'
    }
) => (
    {
        left: '50%',
        right: 'auto',
        fontSize: '14px',
        fontWeight: '400',
        position: 'fixed',
        minHeight: '57px',
        borderRadius: '4px',
        padding: '14px 16px',
        alignItems: 'center',
        transform: 'translateX(-50%)',
        display: open ? 'flex' : 'none',
        justifyContent: 'flex-start',
        gap: '10px',
        zIndex: '1',
        bottom: '24px',
        minWidth: '492px',
        cursor: 'default',
        background: theme.palette.red.dark2,
        color: theme.palette.red.contrastText,
        p: {
            fontSize: '14px',
            fontWeight: '400',
            lineHeight: '24px',
            width: variantType === 'WARNING' ? '296px' : 'auto'
        }
    }
));

export const ButtonContainer = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'variantType'
})<
    {
        variantType?: string
    }
>((
    {
        variantType = 'Save'
    }
) => (
    {
        gap: '16px',
        display: 'flex',
        button: {
            fontSize: '14px',
            fontWeight: '400',
            lineHeight: '18px'
        },
        'button:nth-of-type(1)': {
            ...(variantType === 'EDITING'
                ? {
                    minWidth: '116px',
                    color: theme.palette.primary.main,
                    border: `1px solid ${theme.palette.primary.main}`
                }
                : {
                    color: theme.palette.primary.contrastText,
                    border: `1px solid ${'transparent'}`
                }),
            ':hover': {
                ...(variantType === 'EDITING'
                    ? {
                        color: theme.palette.primary.contrastText,
                        backgroundColor: theme.palette.primary.main
                    }
                    : {
                        backgroundColor: alpha(`${theme.palette.red.darkContrastText}`, 0.07)
                    })
            }
        },
        'button:nth-of-type(2)': {
            ...(variantType === 'WARNING'
                ? {
                    background: 'transparent',
                    color: theme.palette.primary.contrastText,
                    border: `1px solid ${theme.palette.primary.contrastText}`
                } : {
                    border: '1px solid transparent',
                    color: theme.palette.athos.custom03,
                    background: theme.palette.primary.contrastText,
                }),
            '&:disabled': {
                color: theme.palette.primary.contrastText
            },
            ':hover': {
                ...(variantType === 'WARNING'
                    ? {
                        color: theme.palette.primary.main,
                        background: theme.palette.primary.contrastText,
                        border: `1px solid ${theme.palette.primary.contrastText}`
                    } : {
                        border: '1px solid transparent',
                        background: theme.palette.primary.main,
                        color: theme.palette.primary.contrastText,
                    }),
            }
        },
    }
));
