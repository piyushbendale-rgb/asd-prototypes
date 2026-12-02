import { ButtonProps, Interpolation, Theme } from '@mui/material';

const button = {
    MuiButton: {
        styleOverrides: {
            root: {
                fontWeight: 400,
                fontSize: '14px',
                boxShadow: 'none',
                lineHeight: '36px',
                textTransform: 'none',
                minWidth: 'fit-content'
            } as Interpolation<ButtonProps>,

            sizeSmall: {
                height: '28px',
            },
            sizeMedium: {
                height: '40px',
            },
            sizeLarge: {
                height: '44px',
            },
            contained: ({ theme }: { theme: Theme }) => ({
                color: theme.palette.primary.contrastText,
                backgroundColor: theme.palette.athos.custom03,
                '&:hover': {
                    boxShadow: 'none',
                    backgroundColor: theme.palette.primary.dark
                },
                '&:disabled': {
                    backgroundColor: theme.palette.black.light5,
                },
            }),
            outlined: ({ theme }: { theme: Theme }) => ({
                color: theme.palette.athos.custom03,
                borderColor: theme.palette.athos.custom03,
                '&:hover': {
                    backgroundColor: 'transparent',
                    color: theme.palette.primary.dark,
                    borderColor: theme.palette.primary.dark,
                },
                '&:disabled': {
                    border: `1px solid ${theme.palette.black.light2}`
                },
            }),
            text: ({ theme }: { theme: Theme }) => ({
                color: theme.palette.athos.custom05,
                '&:hover': {
                    backgroundColor: theme.palette.dev.custom08,
                },
                '&:disabled': {
                    color: theme.palette.black.light2,
                },
            }),
        },
    },
    MuiIconButton: {
        styleOverrides: {
            root: ({ theme }: { theme: Theme }) => ({
                color: theme.palette.primary.main,
                '&.Mui-disabled': {
                    pointerEvents: 'all',
                    cursor: 'not-allowed',
                }
            }),
        }
    }
};

export default button;
