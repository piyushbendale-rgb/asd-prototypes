import { Theme, alpha } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const select = {
    MuiSelect: {
        defaultProps: {
            IconComponent: ExpandMoreIcon,
        },
        styleOverrides: {
            root: ({ theme }: { theme: Theme }) => ({
                gap: '10px',
                flexShrink: 0,
                height: '56px',
                display: 'flex',
                fontWeight: 400,
                fontSize: '14px',
                borderRadius: '4px',
                alignItems: 'center',
                lineHeight: '24px',
                color: theme.palette.athos.custom02,
            }),
            input: () => ({
                padding: '0px 12px',
            }),
            fieldset: ({ theme }: { theme: Theme }) => ({
                borderRadius: '4px',
                border: `1px solid ${theme.palette.black.dark}`,
            }),
            outlined: ({ theme }: { theme: Theme }) => ({
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: theme.palette.primary.main,
                    borderWidth: '1px'
                },
            }),
            sizeSmall: () => ({
                height: '38px',
            }),
            notchedOutline: ({ theme }: { theme: Theme }) => ({
                '&.Mui-focused': {
                    border: `1px solid ${theme.palette.black.dark}`
                },
            }),
            after: ({ theme }: { theme: Theme }) => ({
                '&::after': {
                    borderBottom: `1px solid ${theme.palette.primary.main}`,
                },
            }),
            placeholder: ({ theme }: { theme: Theme }) => ({
                '&::placeholder': {
                    opacity: 1,
                    fontWeight: 400,
                    fontSize: '14px',
                    lineHeight: '24px',
                    color: theme.palette.athos.custom02,
                },
            }),
        },
    },
    MuiMenuItem: {
        styleOverrides: {
            root: ({ theme }: { theme: Theme }) => ({
                fontWeight: 500,
                lineHeight: '24px',
                fontSize: '14px !important',
                color: theme.palette.athos.custom02,
                '&:hover, &.Mui-focusVisible': {
                    color: theme.palette.athos.custom02,
                    backgroundColor: alpha(theme.palette.info.main, 0.08)
                },
                '&.Mui-selected': {
                    color: theme.palette.primary.main,
                    backgroundColor: alpha(theme.palette.info.main, 0.12),
                    '&.Mui-focusVisible': {
                        backgroundColor: alpha(theme.palette.info.main, 0.12),
                    },
                    '&:hover': {
                        color: theme.palette.primary.main,
                        backgroundColor: alpha(theme.palette.info.main, 0.12)
                    }
                },
            }),
        },
    },
};

export default select;
