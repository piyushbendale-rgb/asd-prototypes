import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    position: 'relative',
    '& label': {
        gap: '3px',
        display: 'flex',
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        marginBottom: '8px',
        alignItems: 'center',
        color: theme.palette.primary.main,
        span: {
            color: theme.palette.red.dark2
        }
    }
});

export const Wrapper = styled(Box)({
    width: '100%',
    display: 'flex',
    '& > *:first-of-type': {
        flex: '0 0 23%',
    },
    '& > *:last-of-type': {
        flex: '1',
    },
    '& .MuiAutocomplete-root fieldset': {
        borderRadius: '4px 0 0 4px',
        borderRight: 'none'
    },
    fieldset: {
        borderRadius: '0px 4px 4px 0',
    }
});

export const Container = styled(Box)({
    gap: '20px',
    display: 'flex',
    flexWrap: 'wrap',
    width: 'calc(80% - 40px)',
    margin: '20px 20px 68px 20px',
    '@media(max-width: 1600px)': {
        width: 'calc(100% - 40px)',
    },
});

export const FieldItem = styled(Box)({
    width: '48%',
    display: 'flex'
});
