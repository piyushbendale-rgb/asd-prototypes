import { Theme } from '@mui/material';

const textfield = {
    MuiFormHelperText: {
        styleOverrides: {
            root: ({ theme }: { theme: Theme }) => ({
                fontWeight: 400,
                marginTop: '8px',
                fontSize: '12px',
                marginLeft: '2px',
                lineHeight: '20px',
                letterSpacing: '0.4px',
                color: theme.palette.dev.custom03,
                '&::placeholder': {
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '24px',
                    color: theme.palette.athos.custom02,
                },
            })
        }
    },
    MuiTextField: {
        styleOverrides: {
            root: ({ theme }: { theme: Theme }) => ({
                '& .MuiInput-underline': {
                    gap: '10px',
                    display: 'flex',
                    fontWeight: 400,
                    fontSize: '16px',
                    padding: '8px 0px',
                    lineHeight: '24px',
                    fontStyle: 'normal',
                    alignItems: 'center',
                    alignSelf: 'stretch',
                    color: theme.palette.black.main,
                    '&::after': {
                        borderBottom: `2px solid ${theme.palette.primary.main}`
                    }
                }
            }),
            inputSizeSmall: {
                height: '27px'
            }
        }
    }
};

export default textfield;
