import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import { FormControl as MuiFormControl, styled } from '@mui/material';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Title = styled(Typography)({
    fontSize: '14px',
    fontWeight: '500',
    marginBottom: '16px',
    color: theme.palette.primary.main,
});

export const Container = styled(Box)({
    marginTop: '16px'
});

export const FlexBox = styled(Box)({
    gap: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
});

export const Note = styled(Box)({
    padding: '16px',
    fontSize: '14px',
    fontWeight: '400',
    position: 'relative',
    color: theme.palette.athos.custom02,
    backgroundColor: theme.palette.dev.custom05,
    svg: {
        top: '12px',
        width: '16px',
        right: '22px',
        height: '16px',
        cursor: 'pointer',
        position: 'absolute',
        color: theme.palette.primary.main,
    },
    ul: {
        margin: '0px'
    }
});

export const FormContainer = styled(Box)({
    marginTop: '8px'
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
