import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import { styled, FormControl as MuiFormControl } from '@mui/material';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MuiTextField from '@/components/ui/common/elements/input/TextField';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';

export const Container = styled(Box)(() => ({
    margin: '8px 32px',
    minHeight: 384,
}));

export const SectionTitle = styled(Typography)(() => ({
    fontSize: 14,
    fontStyle: 'normal',
    fontWeight: 500,
    lineHeight: '21px',
    color: '#283E57',
    marginBottom: 8,
    marginTop: 16,
}));

export const SelectionRow = styled(Box)(({ theme }) => ({
    display: 'flex',
    gap: 24, // spacing between boxes
    marginTop: 8,
    minHeight: '384px',
    [theme.breakpoints.down('md')]: {
        flexDirection: 'column', // stack on small screens
    },
}));

export const SelectionBox = styled(Box)(() => ({
    padding: '12px 16px',
    borderRadius: 4,
    border: '1px solid #D2DEEB',
    background: '#FFF',
    width: '100%'
}));

export const SelectionHeader = styled(Typography, {
    shouldForwardProp: (prop) => prop !== 'isLimitReached',
}
)<
    {
        isLimitReached?: boolean
    }
>((
    {
        isLimitReached = false
    }
) => (
    {
        fontSize: 14,
        fontStyle: 'normal',
        fontWeight: 500,
        lineHeight: '21px',
        color: isLimitReached ? theme.palette.error.main : '#283E57',
    }
));


export const ActionBox = styled(Box)(() => ({
    display: 'flex',
    justifyContent: 'flex-end',
    gap: 8,
    marginTop: 16,
}));

export const SubSection = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'shadow' && prop !== 'checked',
}
)<
    {
        shadow?: boolean,
        checked?: boolean
    }
>((
    {
        shadow = false,
        checked = false
    }
) => (
    {
        margin: '10px 0px',
        '& .MuiFormHelperText-root': {
            minHeight: 'auto'
        },
        ...(shadow ? (checked
            ? {
                borderRadius: '4px',
                background: 'rgba(33, 150, 243, 0.08)',
                border: `1px solid ${theme.palette.athos.custom03}`
            }
            : {
                borderRadius: '4px',
                background: theme.palette.primary.contrastText,
                border: `1px solid ${theme.palette.athos.custom07}`
            })
            : {}
        )
    }
));

export const FieldBox = styled(Box)({
    display: 'flex',
    borderRadius: '4px',
    alignSelf: 'stretch',
    alignItems: 'center',
    padding: '0 8px 0 4px',
});

export const FieldBoxLabel = styled(Typography)({
    display: 'flex',
    fontSize: '14px',
    fontWeight: 500,
    lineHeight: '150%',
    flexGrow: 1,
    color: theme.palette.athos.main
});

export const WebsiteAutocomplete = styled(Autocomplete)(({ theme }) => ({
    minWidth: 300,
    marginTop: theme.spacing(1.25),
    width: '100%',
}));

export const OptionItem = styled('li')(({ theme }) => ({
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    padding: theme.spacing(1, 2),
    borderBottom: `1px solid ${theme.palette.divider}`,
    '&:last-of-type': {
        borderBottom: 'none',
    },
}));

export const OptionLabel = styled(Typography)(() => ({
    fontSize: 14,
    fontWeight: 400,
    lineHeight: '21px',
    color: '#283E57',
    flexGrow: 1,
}));

export const SelectedSiteBox = styled(Box)(() => ({
    display: 'flex',
    alignItems: 'center',
    padding: '8px 16px',
    gap: '8px',
    borderRadius: '4px',
    border: '1px solid #E2ECF8',
    background: 'rgba(33, 150, 243, 0.08)',
    flexGrow: 1,
    marginTop: '10px',
}));

export const SelectedSiteName = styled(Typography)(() => ({
    fontSize: '14px',
    fontWeight: 400,
    lineHeight: '21px',
    color: '#283E57',
    flexGrow: 1,
}));

export const FormControlWrapper = styled(Box)({
    '&&& .MuiAutocomplete-popper': {
        boxShadow: 'none',
    },
    '& .MuiPopper-root': {
        boxShadow: 'none',
    },
    '& .MuiPaper-root': {
        boxShadow: 'none',
    }
});

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    marginBottom: '8px',
    position: 'relative'
});

export const NoResult = styled(Typography)({
    width: '100%',
    display: 'flex',
    fontSize: '12px',
    fontWeight: '400',
    paddingTop: '20px',
    minHeight: '400px',
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'flex-start',
    color: theme.palette.athos.custom02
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
