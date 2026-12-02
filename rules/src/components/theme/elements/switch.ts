import { Theme } from '@mui/material/styles';
import { Interpolation, SwitchProps } from '@mui/material';

const switchButton = {
    MuiSwitch: {
        styleOverrides: {
            root: {
                width: '32.25px',
                height: '18px',
                padding: '0'
            },
            switchBase: ({ theme }: { theme: Theme }) => ({
                padding: '0.2px',
                margin: '1.25px',
                transitionDuration: '300ms',
                '&.Mui-disabled': {
                    '+ .MuiSwitch-track': {
                        opacity: 0.5,
                        cursor: 'not-allowed',
                    },
                },
                '&.Mui-checked': {
                    transform: 'translateX(14px)',
                    color: theme.palette.primary.contrastText,
                    '+ .MuiSwitch-track': {
                        backgroundColor: theme.palette.dev.custom09,
                        opacity: 1,
                        border: 0,
                    },
                    '&.Mui-disabled + .MuiSwitch-track': {
                        opacity: 0.5,
                    },
                    '.MuiSwitch-thumb': {
                        color: theme.palette.athos.custom03,
                        width: '15px',
                        height: '15px',
                    },
                },
            }),
            thumb: {
                boxSizing: 'border-box',
                width: '15px',
                height: '15px',
                boxShadow: 'none',
            } as Interpolation<SwitchProps>,
            track: ({ theme }: { theme: Theme }) => ({
                borderRadius: '13px',
                backgroundColor: theme.palette.black.light5,
                opacity: 1,
            }),
        },
    },
};

export default switchButton;
