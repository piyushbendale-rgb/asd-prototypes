import { Theme } from '@mui/material';

const chip = {
    MuiChip: {
        styleOverrides: {
            root: ({ }: { theme: Theme }) => ({
                gap: '6px',
                variants: [],
                padding: '6px 12px',
                textAlign: 'center',
                borderRadius: '8px',
            }),
            label: {
                padding: '0px'
            },
            icon: {
                width: '12px',
                margin: '0px',
                height: '12px'
            },
            filledPrimary: ({ theme }: { theme: Theme }) => ({
                color: theme.palette.primary.contrastText,
                backgroundColor: theme.palette.primary.main
            }),
            outlinedPrimary: ({ theme }: { theme: Theme }) => ({
                border: `1px solid ${theme.palette.greyColor.light2}`
            }),
            sizeSmall: {
                height: '20px',
                fontSize: '10px',
                fontWeight: '500',
                lineHeight: '20px',
                borderRadius: '0px',
            },
            sizeMedium: {
                height: '32px',
                fontSize: '12px',
                fontWeight: '500',
                lineHeight: '20px',
                borderRadius: '8px',
                padding: '0px 12px'
            },
            deleteIcon: {
                width: '12px',
                height: '12px',
                margin: '0px'
            }
        },
    },
};

export default chip;
