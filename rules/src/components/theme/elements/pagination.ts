import { Theme } from '@mui/material';

const pagination = {
    MuiPagination: {
        styleOverrides: {
            root: {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            },
        },
    },
    MuiPaginationItem: {
        styleOverrides: {
            root: ({ theme }: { theme: Theme }) => ({
                height: '24px',
                margin: '0 5px',
                minWidth: '24px',
                fontSize: '12px',
                borderRadius: '4px',
                backgroundColor: 'transparent',
                color: theme.palette.athos.custom02,
                '&:hover': {
                    color: theme.palette.primary.contrastText,
                    backgroundColor: theme.palette.athos.custom03,
                },
                '&&&.Mui-selected': {
                    color: theme.palette.primary.contrastText,
                    backgroundColor: theme.palette.athos.custom03,
                    '&&&:hover': {
                        color: `${theme.palette.primary.contrastText} !important`,
                        backgroundColor: `${theme.palette.athos.custom03} !important`
                    }
                },
                '&.MuiPaginationItem-ellipsis': {
                    backgroundColor: 'transparent',
                    '&&:hover': {
                        backgroundColor: 'transparent',
                        color: theme.palette.black.main,
                    }
                }
            }),
            outlined: {
                border: 'none',
            },
        },
    },
};

export default pagination;
