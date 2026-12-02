import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const TabWrapper = styled(Box)({
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    '& > div:nth-of-type(1)': {
        width: 'auto'
    }
});

export const ContentWrapper = styled(Box)(() => ({
    width: '100%',
    '& > div:nth-of-type(1)': {
        width: 'auto%',
        margin: '0 24px',
        borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    }
}));
