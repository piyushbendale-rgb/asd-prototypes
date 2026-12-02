import { Interpolation, TabProps, Theme } from '@mui/material';

const tab = {
    MuiTab: {
        styleOverrides: {
            root: ({ theme }: { theme: Theme }) => ({
                gap: '8px',
                width: '100%',
                flex: '1 0 0',
                height: '48px',
                display: 'flex',
                fontWeight: 500,
                fontSize: '14px',
                lineHeight: '22px',
                padding: '0px 16px',
                textAlign: 'center',
                borderRadius: '6px',
                alignItems: 'center',
                alignSelf: 'stretch',
                textTransform: 'none',
                flexDirection: 'column',
                justifyContent: 'center',
                borderBottom: 'transparent',
                background: theme.palette.athos.custom04,
                '&.MuiButtonBase-root': {
                    height: '38px',
                    minHeight: '38px',
                    maxWidth: 'max-content',
                    minWidth: 'max-content'
                },
                '&.MuiButtonBase-root.Mui-selected': {
                    height: '38px',
                    minHeight: '38px',
                    borderRadius: '6px',
                    padding: '8px 16px',
                    backgroundColor: theme.palette.blueGrey.light5,
                },
            }) as Interpolation<TabProps>,
            wrapper: ({ theme }: { theme: Theme }) => ({
                '&.Mui-selected': {
                    color: theme.palette.athos.custom06,
                },
                '&:not(.Mui-selected)': {
                    color: theme.palette.athos.custom02,
                },
            }),
        },
    },
    MuiTabs: {
        styleOverrides: {
            flexContainer: {
                gap: '8px',
                padding: '0px 16px 8px 0px'
            },
            indicator: {
                backgroundColor: 'transparent'
            },
        },
    },
};

export default tab;
