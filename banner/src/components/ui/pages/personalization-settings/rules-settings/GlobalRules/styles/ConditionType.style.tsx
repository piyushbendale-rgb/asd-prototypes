import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import CommonTabs from '@/components/ui/common/elements/navigation/Tabs/Index';

export const Heading = styled(Typography)({
    fontSize: '14px',
    fontWeight: '500',
    lineHeight: '20px',
    marginBottom: '12px',
    color: theme.palette.athos.main
});

export const Tabs = styled(CommonTabs)({
    marginBottom: '8px',
    borderBottom: `1px solid ${theme.palette.athos.custom07}`
});

export const TabBox = styled(Box)({
    overflowY: 'auto',
    maxHeight: '800px'
});
