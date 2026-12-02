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

export const TabWithIcon = styled(Tab)({
    flexDirection: 'row',
    svg: {
        width: '16px',
        height: '16px',
        fill: theme.palette.deepOrange.dark4
    }
});

export const PageButtonContainer = styled(Box)({
    gap: '12px',
    flexShrink: 0,
    height: '68px',
    display: 'flex',
    margin: '0px 24px',
    alignItems: 'center',
    width: 'calc(100% - 48px)',
    justifyContent: 'flex-end',
    borderTop: `1px solid ${theme.palette.athos.custom08}`
});
