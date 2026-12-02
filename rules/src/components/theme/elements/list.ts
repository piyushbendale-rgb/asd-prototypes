import { alpha, Theme } from '@mui/material';

const list = {
    MuiList: {
        styleOverrides: {
            root: () => ({
                padding: 0,
            }),
        },
    },
    MuiListItemButton: {
        styleOverrides: {
            root: ({ theme }: { theme: Theme }) => ({
                '&:hover': {
                    backgroundColor: alpha(theme.palette.info.main, 0.08),
                    color: theme.palette.athos.custom02,
                },
                '&.Mui-selected': {
                    backgroundColor: `${alpha(theme.palette.info.main, 0.12)}`,
                    color: theme.palette.primary.main,
                    '&:hover': {
                        backgroundColor: alpha(theme.palette.info.main, 0.12),
                        color: theme.palette.primary.main,
                    },
                },
            }),
        },
    },
};

export default list;
