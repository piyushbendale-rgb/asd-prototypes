import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const Connectors = styled(Box)({
    gap: '21px',
    padding: '8px',
    display: 'flex',
    borderRadius: '4px',
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
    marginBottom: '10px',
    justifyContent: 'space-between',
    border: '1px solid ' + theme.palette.athos.custom07,
    'img': {
        width: '36px',
        height: '36px',
        objectFit: 'contain'
    },
    'div': {
        gap: '29px',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-start',
        'div': {
            gap: '0px',
            display: 'flex',
            flexDirection: 'column',
            'p:first-of-type': {
                fontSize: '14px',
                fontWeight: '500',
                color: theme.palette.athos.main
            },
            'p:last-of-type': {
                fontSize: '14px',
                fontWeight: '400',
                color: theme.palette.athos.custom02
            }
        }
    },
    'button': {
        color: theme.palette.athos.custom03
    },
    '> div:last-of-type': {
        alignItems: 'center'
    }
});

export const Container = styled(Box)({
    width: '100%',
    padding: '24px'
});
