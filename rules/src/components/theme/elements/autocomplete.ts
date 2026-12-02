import { alpha, Theme } from '@mui/material';

const autoComplete = {
    MuiAutocomplete: {
        styleOverrides: {
            root: () => ({
                '&& .MuiOutlinedInput-root': {
                    paddingLeft: '14px'
                },
                '&& .MuiFilledInput-root.MuiInputBase-root': {
                    paddingBottom: '18px',
                },
                '&& .MuiInputBase-sizeSmall': {
                    height: '38px',
                    input: {
                        paddingLeft: '0 !important'
                    }
                }
            }),
            paper: {
                '& ul': {
                    padding: 0,
                    maxHeight: '250px',
                    lineBreak: 'anywhere',
                }
            },
            popper: ({ theme }: { theme: Theme }) => ({
                boxShadow: `0px 2px 4px ${theme.palette.dev.custom07}`,
                '& .MuiAutocomplete-option': {
                    padding: '12px 16px',
                    '&.Mui-focused': {
                        backgroundColor: alpha(theme.palette.info.main, 0.08),
                    },
                },
                '&&& .MuiAutocomplete-option.Mui-focused': {
                    backgroundColor: alpha(theme.palette.info.main, 0.08),
                },
            }),
            option: ({ theme }: { theme: Theme }) => ({
                fontWeight: 500,
                fontSize: '14px',
                lineHeight: '24px',
                padding: '8px 12px',
                backgroundColor: 'transparent',
                color: theme.palette.athos.custom02,
                transition: 'background-color 0.2s ease, color 0.2s ease',
                '&:hover': {
                    backgroundColor: alpha(theme.palette.info.main, 0.08),
                    color: theme.palette.athos.custom02,
                },
                '&[aria-selected="true"]': {
                    backgroundColor: `${alpha(theme.palette.info.main, 0.12)} !important`,
                    color: theme.palette.primary.main,
                    '&:hover': {
                        backgroundColor: alpha(theme.palette.info.main, 0.12),
                        color: theme.palette.primary.main,
                    },
                },
            })
        },
    },
};

export default autoComplete;
