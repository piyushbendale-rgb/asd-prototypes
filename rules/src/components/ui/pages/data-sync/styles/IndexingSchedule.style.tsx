import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    width: '100%',
    padding: '16px 16px',
    borderBottom: '1px solid ' + theme.palette.athos.custom08,
});

export const Information = styled(Box)({
    display: 'flex',
    flexWrap: 'wrap',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    alignSelf: 'stretch',
    '> div:first-of-type': {
        display: 'flex',
        flexDirection: 'row',
        gap: '7px',
        'p:first-of-type': {
            color: theme.palette.text.primary,
            fontSize: '11px',
            fontWeight: 400,
        },
        'p:nth-of-type(2)': {
            color: theme.palette.text.secondary,
            fontSize: '11px',
        }
    },
    '> div:last-of-type': {
        display: 'flex',
        flexDirection: 'row',
        gap: '8px',
    }
});

export const ButtonContainer = styled(Box)({
    button: {
        fontSize: '12px',
        height: '36px',
    }
});
