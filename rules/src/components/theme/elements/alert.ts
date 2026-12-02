import { Theme } from '@mui/material';

const alert = {
    MuiAlert: {
        styleOverrides: {
            root: ({ theme }: { theme: Theme }) => ({
                gap: '16px',
                width: '492px',
                display: 'flex',
                fontWeight: 400,
                fontSize: '16px',
                boxShadow: 'none',
                alignItems: 'center',
                alignSelf: 'stretch',
                padding: '14px 16px',
                color: theme.palette.primary.main,
            }),

            standardSuccess: ({ theme }: { theme: Theme }) => ({
                backgroundColor: theme.palette.primary.main,
                color: theme.palette.primary.contrastText,
            }),

            standardError: ({ theme }: { theme: Theme }) => ({
                backgroundColor: theme.palette.orange.light5,
                color: theme.palette.primary.main,
            }),

            standardInfo: ({ theme }: { theme: Theme }) => ({
                backgroundColor: theme.palette.primary.main,
                color: theme.palette.primary.contrastText,
            }),

            filledSuccess: ({ theme }: { theme: Theme }) => ({
                backgroundColor: theme.palette.success.light,
                color: theme.palette.primary.main,
            }),

            filledError: ({ theme }: { theme: Theme }) => ({
                backgroundColor: theme.palette.orange.light5,
                color: theme.palette.primary.main,
            }),

            filledInfo: ({ theme }: { theme: Theme }) => ({
                backgroundColor: theme.palette.deepPurple.light4,
                color: theme.palette.primary.main,
            }),
            icon: {
                padding: '0px',
            },
            message: {
                padding: '0px',
            },
            action: {
                padding: '0px 16px',
            },
        },
    },
};

export default alert;
