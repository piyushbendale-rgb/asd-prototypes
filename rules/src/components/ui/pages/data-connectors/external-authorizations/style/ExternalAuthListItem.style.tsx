import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Chip from '@/components/ui/common/elements/data-display/Chip';

export const Connectors = styled(Box)({
    display: 'flex',
    margin: '8px 0',
    padding: '0 8px',
    borderRadius: '4px',
    flexDirection: 'row',
    justifyContent: 'space-between',
    border: '1px solid ' + theme.palette.athos.custom07
});

export const FirstBox = styled(Box)({
    gap: '29px',
    display: 'flex',
    flexDirection: 'row',
    'div:first-of-type': {
        minWidth: '150px',
        padding: '8px 24px 8px 0px'
    },
    'div:not(:first-of-type)': {
        padding: '8px 24px'
    }
});

export const SecondBox = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    'button': {
        color: theme.palette.athos.custom03
    }
});

export const InfoBox = styled(Box)({
    display: 'flex',
    flexDirection: 'column',
    'p:first-of-type': {
        fontWeight: 500,
        fontSize: ' 14px',
        color: theme.palette.primary.main
    },
    'p:last-of-type:not(:first-of-type)': {
        fontWeight: 400,
        fontSize: '14px',
        color: theme.palette.athos.custom02
    }
});

export const StatusChip = styled(Chip)({
    display: 'flex',
    flexDirection: 'row-reverse',
    '&&.MuiChip-root': {
        borderRadius: '4px',
        padding: '0px 4px',
        minWidth: 'fit-content',
    },
    '&&&.MuiChip-filledSuccess': {
        color: theme.palette.primary.contrastText,
        background: theme.palette.athos.custom03
    },
    '&&&.MuiChip-filledWarning': {
        color: theme.palette.primary.main,
        background: theme.palette.amber.light4
    },
    '&&&.MuiChip-filledError': {
        color: theme.palette.primary.contrastText,
        background: theme.palette.red.dark2
    },
    '&&&.MuiChip-filledInfo': {
        color: 'rgba(0, 0, 0, 0.57)', //TODO: Color not available in palette
        background: '#DADADA' //TODO: Color not available in palette
    }
});
