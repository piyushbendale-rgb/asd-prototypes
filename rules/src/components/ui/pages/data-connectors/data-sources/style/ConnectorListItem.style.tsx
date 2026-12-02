import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Chip from '@/components/ui/common/elements/data-display/Chip';

export const Connectors = styled(Box)({
    gap: '21px',
    display: 'flex',
    borderRadius: '4px',
    padding: '8px',
    marginBottom: '10px',
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
    justifyContent: 'space-between',
    border: `1px solid ${theme.palette.athos.custom08}`,
    'img': {
        height: '40px',
        width: '40px',
        padding: '6px',
        borderRadius: '4px',
        objectFit: 'contain',
        border: `1px solid ${theme.palette.athos.custom08}`,
    },
    'div': {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: '35px',
        'div': {
            gap: '0px',
            display: 'flex',
            flexDirection: 'column',
            ':last-of-type': {
                marginRight: '0px'
            },
            'p:first-of-type': {
                fontSize: '14px',
                fontWeight: '500',
                color: theme.palette.primary.main,
                button: {
                    height: 'auto',
                    borderRadius: '0',
                    fontWeight: '500',
                    lineHeight: 'normal',
                    backgroundColor: 'transparent',
                    color: theme.palette.primary.main
                }
            },
            'p:last-of-type:not(:first-of-type)': {
                fontSize: '14px',
                fontWeight: '400',
                color: theme.palette.primary.main,
            }
        }
    },
    button: {
        borderRadius: '8px',
        backgroundColor: 'rgba(33, 150, 243, 0.08)', //TODO: Color not available in palette
        'svg': {
            width: '16px',
            height: '16px'
        }
    },
    '> div:last-of-type': {
        alignItems: 'center'
    }
});

export const StatusChip = styled(Chip)({
    '&&.MuiChip-root': {
        borderRadius: '4px',
        padding: '0px 4px',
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
        color:  theme.palette.primary.contrastText,
        background: theme.palette.red.dark2
    },
    '&&&.MuiChip-filledInfo': {
        color: 'rgba(0, 0, 0, 0.57)', //TODO: Color not available in palette
        background: '#DADADA' //TODO: Color not available in palette
    }
});
