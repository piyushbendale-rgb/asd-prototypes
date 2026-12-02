import theme from '@/components/theme';
import { styled } from '@mui/material';

export const AutocompletePopper = styled('div')({
    '&&': {
        zIndex: 2000,
        boxShadow: 'none'
    },
    '&& .MuiAutocomplete-option': {
        fontWeight: 500,
        fontSize: '14px',
        overflow: 'hidden',
        lineHeight: '28px',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
        padding: '8px 0px 8px 0px',
        color: theme.palette.athos.custom02,
    },
    '&& .MuiAutocomplete-listbox': {
        maxHeight: '400px',
        paddingBottom: '0px'
    }
});
