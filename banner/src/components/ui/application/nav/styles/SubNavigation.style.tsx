import styled from '@emotion/styled';
import theme from '@/components/theme';
import { appLayout } from '@/store/app-config/slice';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiDrawer from '@/components/ui/common/elements/navigation/Drawer';
import MuiToolbar from '@/components/ui/common/elements/data-display/Toolbar';
import CommonList from '@/components/ui/common/elements/data-display/List/Index';

export const Drawer = styled(MuiDrawer,
    {
        shouldForwardProp: (prop) => prop !== 'isOpen',
    }
)<
    {
        isOpen: boolean

    }>((
        {
            isOpen
        }
    ) => (
        {
            flexShrink: 0,
            width: '260px',
            display: isOpen ? 'block' : 'none',
            backgroundColor: theme.palette.deepPurple.accent1,
            transition: theme.transitions.create('width', {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.leavingScreen,
            }),
            '*::-webkit-scrollbar': {
                width: '3px',
                height: '3px',
            },
            '& > :first-of-type': {
                top: '68px',
                zIndex: 99,
                position: 'fixed',
                paddingLeft: '8px',
                borderRight: 'none',
                boxSizing: 'border-box',
                height: 'calc(100% - 69px)',
                width: `${appLayout.MAIN_DRAWER_WIDTH}px`,
                marginLeft: `${(appLayout.MAIN_NAVIGATION_MARGIN) + 1}px`,
                '& > div:nth-of-type(1)': {
                    padding: '0',
                    height: '64px',
                    minHeight: '64px',
                    borderRight: `1.2px solid ${theme.palette.athos.custom08}`,
                    borderBottom: `1.2px solid ${theme.palette.athos.custom08}`,
                }
            },
        }
    )
    );

export const List = styled(CommonList)({
    height: '100%',
    padding: '0 0 30px 0',
    color: theme.palette.deepPurple.light2,
    backgroundColor: theme.palette.deepPurple.accent1,
    borderRight: `1.2px solid ${theme.palette.athos.custom08}`,
});

export const Toolbar = styled(MuiToolbar)({
    borderBottom: `1px solid ${theme.palette.athos.custom08}`
});

export const NavTitle = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    backgroundColor: theme.palette.deepPurple.accent1,
    'span': {
        padding: '14px',
        fontWeight: 600,
        fontSize: '14px',
        lineHeight: '22px',
        textTransform: 'uppercase',
        color: theme.palette.athos.custom03
    }
});
