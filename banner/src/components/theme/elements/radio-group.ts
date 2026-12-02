import { Theme } from '@mui/material';

const radioGroup = {
    MuiFormGroup: {
        styleOverrides: {
            root: ({ theme }: { theme: Theme }) => ({
                borderRadius: '4px',
                backgroundColor: theme.palette.blueGrey.light5
            })
        }
    },
    MuiRadioGroup: {
        styleOverrides: {
            root: ({ theme }: { theme: Theme }) => ({
                borderRadius: '4px',
                backgroundColor: theme.palette.blueGrey.light5
            })
        }
    },
};

export default radioGroup;
