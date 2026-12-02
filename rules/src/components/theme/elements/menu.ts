import { Theme } from '@mui/material';

const menu = {
    MuiMenu: {
        styleOverrides: {
            paper: () => ({
                minWidth: '212px',
                maxHeight: '250px',
                borderRadius: '0px',
                margin: 0,
                ul: {
                    li: {
                        fontSize: '16px'
                    }
                }
            }),
        },
    },

    MuiMenuItem: {
        styleOverrides: {
            root: ({ theme }: { theme: Theme }) => ({
                height: '48px',
                display: 'flex',
                alignItems: 'center',
                fontSize: '14px',
                color: theme.palette.text.primary,
            }),
        },
    },
};

export default menu;
