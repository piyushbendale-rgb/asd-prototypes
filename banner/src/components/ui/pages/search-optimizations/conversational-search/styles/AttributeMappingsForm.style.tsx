import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiChip from '@/components/ui/common/elements/data-display/Chip';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';

export const FormControl = styled(MuiFormControl)({
    width: '49%',
    display: 'flex',
    '& label': {
        gap: '3px',
        display: 'flex',
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        marginBottom: '8px',
        alignItems: 'center',
        color: theme.palette.primary.main,
        '& span': {
            color: theme.palette.red.dark2
        }
    }
});

export const Container = styled(Box)({
    width: '100%',
    padding: '16px 24px',
    display: 'flex',
    gap: '12px'
});

export const AutoCompleteWithChip = styled(Autocomplete)({
    '&& .MuiInputBase-root': {
        minHeight: '38px',
        maxHeight: '100%',
        height: '100%',
    }
});

export const Chip = styled(MuiChip)({
    height: '22px',
    fontSize: '12px',
    fontWeight: '400',
    lineHeight: '150%',
    borderRadius: '4px',
    margin: '0 !important',
    color: theme.palette.red.contrastText,
    background: theme.palette.primary.main,
    svg: {
        fill: theme.palette.red.contrastText
    }
});
