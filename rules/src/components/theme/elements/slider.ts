import { Theme } from '@mui/material';

const slider = {
    MuiSlider: {
        styleOverrides: {
            thumb: ({ theme }: { theme: Theme }) => ({
                color: theme.palette.primary.main,
            }),
            rail: ({ theme }: { theme: Theme }) => ({
                backgroundColor: theme.palette.black.light5,
            }),
            track: ({ theme }: { theme: Theme }) => ({
                color: theme.palette.primary.main,
            }),
        },
    },
};

export default slider;
