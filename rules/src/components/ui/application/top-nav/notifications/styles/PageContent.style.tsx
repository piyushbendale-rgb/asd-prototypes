import styled from '@emotion/styled';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Badge from '@/components/ui/common/elements/data-display/Badge';
import MuiDrawer from '@/components/ui/common/elements/navigation/Drawer';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Drawer = styled(MuiDrawer)({
    top: '68px',
    left: '72px',
    zIndex: '98',
    flexShrink: 0,
    '*::-webkit-scrollbar': {
        width: '3px',
        height: '3px'
    },
    '& .MuiBackdrop-root': {
        top: '68px',
        left: '72px'
    },
    '& .MuiDrawer-paper': {
        zIndex: 99,
        top: '68px',
        width: '680px',
        borderTop: 'none',
        overflow: 'hidden',
        borderBottom: 'none',
        border: `1px solid ${theme.palette.athos.custom08}`
    },
});

export const NotificationBadge = styled(Badge)({
    cursor: 'pointer',
    '& .MuiBadge-badge': {
        top: '4px',
        right: '12px',
        height: '14px',
        fontWeight: 400,
        minWidth: '21px',
        fontSize: '10px',
        lineHeight: '12px',
        backgroundColor: theme.palette.red.dark3,
        color: theme.palette.primary.contrastText
    },
    svg: {
        fill: theme.palette.athos.custom03
    }
});

export const DrawerHeader = styled(Box)({
    display: 'flex',
    padding: '8px 16px',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottom: `3px solid ${theme.palette.athos.custom08}`,
    span: {
        fontWeight: 500,
        fontSize: '14px',
        lineHeight: '22px',
        color: theme.palette.athos.main
    },
    button: {
        backgroundColor: 'transparent'
    }
});

export const SectionHeader = styled(Typography)({
    fontWeight: 500,
    fontSize: '14px',
    lineHeight: '22px',
    padding: '8px 16px',
    color: theme.palette.athos.main,
    backgroundColor: theme.palette.athos.custom08,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`
});

export const Container = styled(Box)({
    height: '100%',
    overflowY: 'auto',
    marginBottom: '67px'
});

export const TabContainer = styled(Box)({
    padding: '10px 0 0 10px',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`
});
