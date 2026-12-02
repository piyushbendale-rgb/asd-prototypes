import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonTabs from '@/components/ui/common/elements/navigation/Tabs/Index';

export const DesktopContainer = styled(Box)({
    height: '480px',
    borderRadius: '24px',
    position: 'relative',
    border: `10px solid ${theme.palette.athos.main}`,
    '& iframe': {
        paddingTop: '10px'
    }
});

export const Tabs = styled(CommonTabs)({
    padding: '16px 0 0 16px',
    borderBottom: `1px solid ${theme.palette.athos.custom07}`
});

export const DesktopHeader = styled(Box)({
    gap: '4px',
    height: '10%',
    padding: '8px',
    display: 'flex',
    justifyContent: 'flex-end',
    svg: {
        fontSize: '16px',
        color: theme.palette.athos.main
    }
});

export const DesktopBody = styled(Box)({
    height: '90%',
    display: 'flex',
    borderBottomLeftRadius: '14px',
    borderBottomRightRadius: '14px',
    background: theme.palette.athos.custom07
});

export const Wrapper = styled(Box)({
    padding: '24px',
    background: theme.palette.dev.custom05
});

export const MobileContainer = styled(Box)({
    width: '300px',
    height: '480px',
    margin: '0 auto',
    borderRadius: '24px',
    padding: '24px 12px',
    background: theme.palette.athos.main
});

export const MobileBody = styled(Box)({
    height: '100%',
    display: 'flex',
    background: theme.palette.athos.custom07,
    '& iframe': {
        paddingTop: '20px'
    }
});

export const MobileButton = styled(Box)({
    width: '30%',
    height: '4px',
    margin: '0 auto',
    marginTop: '8px',
    borderRadius: '8px',
    background: theme.palette.athos.custom04
});
