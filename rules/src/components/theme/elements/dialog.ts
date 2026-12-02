import { DialogProps, Interpolation, Theme } from '@mui/material';

const dialog = {
    MuiDialog: {
        styleOverrides: {
            paper: {
                overflowX: 'hidden',
            } as Interpolation<DialogProps>,
        },
    },
    MuiDialogContent: {
        styleOverrides: {
            root: ({ theme }: { theme: Theme }) => ({
                padding: 0,
                backgroundColor: theme.palette.primary.contrastText,
                '[data-dialog="body"]': {
                    maxHeight: '600px',
                    overflow: 'auto',
                    '@media(max-height: 810px)': {
                        maxHeight: '500px',
                    },
                    '@media(max-height: 715px)': {
                        maxHeight: '400px',
                    },
                    '@media(max-height: 610px)': {
                        maxHeight: '300px',
                    },
                    '@media(max-height: 510px)': {
                        maxHeight: '200px',
                    },
                    '@media(max-height: 410px)': {
                        maxHeight: '120px'
                    },
                    '@media(max-height: 340px)': {
                        maxHeight: '70px'
                    }
                },
                '[data-dialog="action"]': {
                    gap: '8px',
                    display: 'flex',
                    padding: '30px 32px',
                    justifyContent: 'flex-end',
                    borderTop: `1px solid ${theme.palette.athos.custom08}`
                }
            }),
        },
    },
};

export default dialog;
