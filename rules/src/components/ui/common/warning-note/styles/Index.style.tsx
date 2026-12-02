import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const SingleNote = styled(Box)({
    marginTop: '40px',
    width: 'fit-content',
    padding: '14px',
    borderRadius: '4px',
    display: 'flex',
    alignItems: 'center',
    background: '#FFF3E0', // TODO: Color not available in palette
    '&&& p': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '22px',
        whiteSpace: 'normal',
        color: theme.palette.black.dark5,
        margin: 0
    }
});

export const MultiNote = styled(Box)({
    padding: '14px',
    display: 'block',
    marginTop: '40px',
    borderRadius: '4px',
    width: 'fit-content',
    background: '#FFF3E0', // TODO: Color not available in palette
    '&&& p:first-of-type': {
        margin: '0 0 8px 0',
        fontSize: '14px',
        fontWeight: '600',
        lineHeight: '22px',
        whiteSpace: 'normal',
        display: 'block',        
        listStyle: 'none',
        color: theme.palette.black.dark5
    },
    '&&& p:not(:first-of-type)': {
        margin: 0,
        fontSize: '14px',
        padding: '2px 0',
        fontWeight: '400',
        lineHeight: '22px',
        listStyle: 'unset',
        whiteSpace: 'normal',
        display: 'list-item',
        marginLeft: '16px',
        color: theme.palette.black.dark5
    }
});
