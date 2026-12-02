import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiTab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import MuiTextField from '@/components/ui/common/elements/input/TextField';
import MuiTabs from '@/components/ui/common/elements/navigation/Tabs/Index';

export const Container = styled(Box)(() => ({
    margin: '8px 32px',
}));

export const Tabs = styled(MuiTabs)({
    '& .MuiTabs-flexContainer': {
        gap: '4px',
        padding: 0,
    },

    '& .MuiTabs-indicator': {
        height: 4,
        backgroundColor: theme.palette.athos.custom03,
        top: 0,
        bottom: 'auto',
    },
});

export const Tab = styled(MuiTab)({
    textTransform: 'none',
    fontWeight: 400,
    fontSize: 14,
    lineHeight: '22px',
    color: theme.palette.athos.custom02,
    transition: 'all 0.3s',
    borderRadius: 0,
    background: 'transparent',
    backgroundColor: 'transparent',
    maxWidth: 'none',
    minWidth: 0,
    flex: '1 1 0',
    width: 'auto',
    borderTop: '4px solid #D2DEEB', // TODO -> color not mentioned in theme
    padding: '12px 8px',
    alignItems: 'flex-start',

    '& .MuiTab-wrapper': {
        alignItems: 'flex-start',
        width: '100%',
    },

    '&.MuiButtonBase-root': {
        maxWidth: 'none',
        minWidth: 0,
        borderRadius: 0,
        borderTop: '4px solid #D2DEEB', // TODO -> color not mentioned in theme,
        padding: '12px 8px',
        alignItems: 'flex-start',
    },

    '&.MuiButtonBase-root.Mui-selected': {
        borderRadius: 0,
        backgroundColor: 'transparent',
        background: 'transparent',
        color: theme.palette.primary.main,
        fontWeight: 400,
        borderTop: `4px solid ${theme.palette.athos.custom03}`,
        padding: '12px 8px',
        alignItems: 'flex-start',
    },

    '&.Mui-selected': {
        color: theme.palette.primary.main,
        fontWeight: 400,
        backgroundColor: 'transparent',
        borderTop: `4px solid ${theme.palette.athos.custom03}`,
    },

    '&.Mui-disabled': {
        color: theme.palette.text.disabled,
        opacity: 0.5,
        borderTop: '4px solid #D2DEEB', // TODO -> color not mentioned in theme,
    },

    '&:not(.Mui-disabled):hover': {
        color: theme.palette.primary.main,
        backgroundColor: theme.palette.action.hover,
    },
});

export const TextField = styled(MuiTextField)({
    '& .MuiOutlinedInput-root': {
        margin: '8px 0',
        borderRadius: '4px',

        '& fieldset': {
            border: '1px solid rgba(0, 0, 0, 0.23)',
        },

        '&:hover fieldset': {
            border: '1px solid rgba(0, 0, 0, 0.23)',
        },

        '&.Mui-focused fieldset': {
            border: '1px solid rgba(0, 0, 0, 0.23)',
        },
    },

    '& .MuiOutlinedInput-input': {
        padding: '10px 14px 10px 0',
        fontSize: '14px',
        lineHeight: '20px',

        '&::placeholder': {
            color: theme.palette.text.secondary,
            opacity: 0.6,
        },
    },

    '& .MuiInputAdornment-root': {
        color: theme.palette.text.secondary,
        marginRight: '0px',
        marginLeft: '12px',
    },
});
