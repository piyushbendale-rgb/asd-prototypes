import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    padding: '20px',
});

export const FilterContainer = styled(Box)({
    gap: '12px',
    padding: '16px',
    display: 'flex',
    borderRadius: '8px',
    flexDirection: 'column',
    backgroundColor: '#F7F8FB',
    border: `1px solid ${theme.palette.greyColor.light2}`
});

export const TabDescription = styled(Box)({
    '& p': {
        textWrap: 'auto',
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '22px',
        color: theme.palette.athos.custom02
    }
});
