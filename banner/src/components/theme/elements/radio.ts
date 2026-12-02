import { Theme } from '@mui/material';

const radio = {
    MuiRadio: {
        styleOverrides: {
            root: ({ theme }: { theme: Theme }) => ({
                color: theme.palette.primary.main,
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

export default radio;
