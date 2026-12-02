import { Theme } from '@mui/material';

const checkbox = {
    MuiCheckbox: {
        styleOverrides: {
            root: () => ({
                display: 'inline-flex',
                width: '32px',
                height: '32px',
                padding: '0px 16px',
                justifyContent: 'center',
                alignItems: 'center',
                flexShrink: 0,
                borderRadius: '32px',
            }),

            checked: ({ theme }: { theme: Theme }) => ({
                color: theme.palette.primary.main,
            }),
            disabled: ({ theme }: { theme: Theme }) => ({
                color: theme.palette.action.disabled,
            }),
            hover: ({ theme }: { theme: Theme }) => ({
                borderRadius: '32px',
                backgroundColor: theme.palette.action.hover,
            }),

        },
    },
    MuiFormControlLabel: {
        styleOverrides: {
            label: ({ theme }: { theme: Theme }) => ({
                fontSize: '16px',
                color: theme.palette.primary.main,
            }),
        },
    },
};

export default checkbox;
