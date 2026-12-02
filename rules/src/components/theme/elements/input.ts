import { Theme } from '@mui/material';

const input = {
    MuiInputBase: {
        styleOverrides: {
            input: ({ theme }: { theme: Theme }) => ({
                '&::placeholder': {
                    opacity: 0.5,
                    fontWeight: 400,
                    fontSize: '14px',
                    lineHeight: '20px',
                    color: theme.palette.athos.custom02,
                },
            }),
            multiline: {
                padding: '8px 12px'
            }
        }
    },

    MuiFilledInput: {
        styleOverrides: {
            root: ({ theme }: { theme: Theme }) => ({
                fontWeight: 400,
                fontSize: '14px',
                lineHeight: '20px',
                color: theme.palette.athos.custom02,
                '&:not(.MuiInputBase-multiline)': {
                    height: '56px',
                    padding: '16.5px 0px'
                },
                '&.MuiInputBase-sizeSmall': {
                    height: '52px'
                },
                '&::after': {
                    borderBottom: `2px solid ${theme.palette.primary.main}`
                }
            }),
            multiline: {
                padding: '8px 12px'
            }
        }
    },
    MuiOutlinedInput: {
        styleOverrides: {
            root: ({ theme }: { theme: Theme }) => ({
                gap: '10px',
                flexShrink: 0,
                display: 'flex',
                fontWeight: 400,
                fontSize: '14px',
                lineHeight: '20px',
                alignItems: 'center',
                color: theme.palette.athos.custom02,
                '&:not(.MuiInputBase-multiline)': {
                    height: '55px',
                    padding: '16.5px 0px'
                },
                '&:not(.Mui-error)': {
                    '&.Mui-focused fieldset': {
                        borderColor: theme.palette.primary.main,
                        borderWidth: '1px !important',
                    }
                },
                '& + .MuiFormHelperText-root': {
                    minHeight: '20px',
                    color: theme.palette.error.main
                },
                '&.MuiInputBase-sizeSmall': {
                    height: '38px',
                    padding: '0px'
                },
                '& input:focus': {
                    color: theme.palette.primary.main
                }
            }),
            multiline: {
                padding: '8px 12px'
            }
        }
    }
};

export default input;
