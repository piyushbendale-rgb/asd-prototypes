import { Theme } from '@mui/material';

const drawer = {
    MuiDrawer: {
        styleOverrides: {
            root: ({ theme }: { theme: Theme }) => ({
                flexShrink: 0,
                whiteSpace: 'nowrap',
                boxSizing: 'border-box',
                color: theme.palette.deepPurple.contrastText,
                variants: []
            }),
        },
    },
};

export default drawer;
