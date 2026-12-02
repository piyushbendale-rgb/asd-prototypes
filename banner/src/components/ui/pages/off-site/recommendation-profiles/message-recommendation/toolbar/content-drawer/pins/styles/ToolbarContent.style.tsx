import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    padding: '16px'
});

export const FiltersAppliedBox = styled(Box)({
    width: '100%',
    display: 'flex',
    marginTop: '10px',
    justifyContent: 'space-between',
    button: {
        color: theme.palette.athos.custom03
    }
});

export const FilterContainer = styled(Box)({
    gap: '10px',
    display: 'flex'
});

export const FiltersAppliedChips = styled(Box)({
    gap: '10px',
    width: '100%',
    display: 'flex',
    flexWrap: 'wrap',
    padding: '8px 0 0',
    '& .MuiChip-root ': {
        height: '24px',
        fontSize: '12px',
        fontWeight: '400',
        padding: '0px 8px',
        width: 'max-content',
        borderRadius: '4px'
    }
});

export const PaginationContainer = styled(Box)({
    marginTop: '10px',
    'div:first-of-type': {
        display: 'flex',
        justifyContent: 'space-between',
    },
    'div:last-child': {
        width: '100%',
        display: 'block',
        flexWrap: 'wrap',
        justifyContent: 'center',
        nav: {
            margin: '10px 0',
            padding: '10px 0',
            justifyContent: 'center',
            borderTop: `1px solid ${theme.palette.athos.custom08}`,
            borderBottom: `1px solid ${theme.palette.athos.custom08}`
        }
    }
});
