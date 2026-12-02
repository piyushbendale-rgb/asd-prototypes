import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';

export const PageContainer = styled(Box)({
    width: '100%',
    '& > :first-of-type': {
        width: 'auto',
        margin: '0 24px',
        borderBottom: `1px solid ${theme.palette.athos.custom08}`
    }
});

export const MarketingContainer = styled(Box)({
    padding: '16px 24px',
    width: '100%',
});

export const TabWithIcon = styled(Tab)({
    flexDirection: 'row',
    svg: {
        width: '16px',
        height: '16px',
        fill: theme.palette.deepOrange.dark4
    }
});
