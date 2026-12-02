import styled from '@emotion/styled';
import theme from '@/components/theme';
import MuiDrawer from '@/components/ui/common/elements/navigation/Drawer';

const closedMixin = () => ({
    width: '0',
    transition: theme.transitions.create('all', {
        easing: theme.transitions.easing.easeInOut,
        duration: theme.transitions.duration.enteringScreen,
    }),
});
const openedMixin = (drawerWidth: number) => ({
    width: drawerWidth,
    transition: theme.transitions.create('all', {
        easing: theme.transitions.easing.easeInOut,
        duration: theme.transitions.duration.leavingScreen,
    }),
});

export const Drawer = styled(MuiDrawer, {
    shouldForwardProp: (prop) => prop !== 'open' && prop !== 'drawerWidth'
})<{
    open: boolean;
    drawerWidth: number;
}>((
    {
        open,
        drawerWidth

    }) => (
    {
        flexShrink: 0,
        whiteSpace: 'nowrap',
        boxSizing: 'border-box',
        '*::-webkit-scrollbar': {
            width: '6px',
        },
        ...(open ? openedMixin(drawerWidth) : closedMixin()),
        '& > div:nth-of-type(1)': {
            zIndex: 1,
            position: 'relative',
            boxSizing: 'border-box',
            ...(open ? openedMixin(drawerWidth) : closedMixin()),
            borderRight: `1px solid ${theme.palette.athos.custom08}`,
            '& > div:nth-of-type(1)': {
                height: 'calc(100vh - 65px)',
            }
        },
    }
));
