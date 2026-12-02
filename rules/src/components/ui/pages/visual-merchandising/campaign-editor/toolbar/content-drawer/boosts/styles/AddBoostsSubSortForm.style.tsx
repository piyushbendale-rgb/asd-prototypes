import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { styled, FormControl as MuiFormControl, alpha } from '@mui/material';

export const FormControlWrapper = styled(Box)({
    padding: '16px 24px',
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

export const FieldBox = styled(Box)({
    width: '100%',
    height: 'auto',
    padding: '8px',
    display: 'flex',
    borderRadius: '4px',
    marginBottom: '8px',
    alignItems: 'center',
    justifyContent: 'space-between',
    border: `1px solid ${theme.palette.athos.custom08}`,
    '& .MuiAutocomplete-option': {
        marginBottom: '8px',
        justifyContent: 'space-between',
    },
    'svg': {
        height: '16px',
        width: '16px',
        color: theme.palette.athos.custom02,
    },
    'div': {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
    },
    'p:nth-of-type(1)': {
        fontWeight: 500,
        fontSize: '14px',
        lineHeight: '20px',
        color: theme.palette.athos.custom02,
    },
    'p:nth-of-type(2)': {
        fontWeight: 400,
        fontSize: '12px',
        lineHeight: '20px',
        color: theme.palette.athos.custom02,
    },
    '&:hover': {
        cursor: 'pointer',
        background: alpha(theme.palette.info.main, 0.08),
        border: `1px solid ${theme.palette.athos.custom03}`,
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
