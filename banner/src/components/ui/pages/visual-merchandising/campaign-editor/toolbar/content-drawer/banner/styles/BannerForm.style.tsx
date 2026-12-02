import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import { FormControl as MuiFormControl, styled } from '@mui/material';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const FormWrapper = styled(Box)({
    gap: '22px',
    display: 'flex',
    overflow: 'auto',
    maxHeight: '524px',
    overflowX: 'hidden',
    padding: '16px 24px',
    '::-webkit-scrollbar': {
        width: '10px',
        height: '10px'
    },
    '@media(max-height: 670px)': {
        maxHeight: '350px'
    },
});

export const FormControl = styled(MuiFormControl)({
    gap: '4px',
    width: '100%',
    display: 'flex',
    marginTop: '16px',
    flexDirection: 'column',
    label: {
        gap: '8px',
        display: 'flex',
        fontSize: '14px',
        fontWeight: '500',
        alignItems: 'center',
        color: theme.palette.primary.main,
        '&::placeholder': {
            color: theme.palette.black.light
        }
    },
    textarea: {
        borderRadius: '4px',
        padding: '8px 12px',
        border: `1px solid ${theme.palette.black.light4}`,
    },
    svg: {
        width: '16px',
        height: '16px',
        color: theme.palette.primary.main
    }
});

export const Title = styled(Typography)({
    fontSize: '16px',
    fontWeight: '700',
    color: theme.palette.primary.main,
});
