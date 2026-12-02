import theme from '@/components/theme';
import { styled } from '@mui/material/styles';
import Box from '@/components/ui/common/elements/layout/Box';
import Drawer from '@/components/ui/common/elements/navigation/Drawer';

export const Section = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'isActive' && prop !== 'isError' && prop !== 'isDrawerOpen' && prop !== 'isLocked',
    }
)<
    {
        isActive: boolean;
        isError: boolean;
        isLocked?: boolean;
        isDrawerOpen?: boolean;
    }
>((
    {
        isActive,
        isError,
        isLocked,
        isDrawerOpen
    }
) => (
    {
        height: '64px',
        display: 'flex',
        cursor: 'pointer',
        position: 'relative',
        'svg:nth-of-type(2)': {
            top: '4px',
            right: '4px',
            width: '16px',
            height: '16px',
            position: 'absolute',
            color: theme.palette.dev.custom03,
            transition: theme.transitions.create('all', {
                duration: isDrawerOpen ? 100 : 300,
                easing: theme.transitions.easing.sharp,
                delay: isDrawerOpen ? 0 : 100,
            }),
        },
        alignItems: 'center',
        alignSelf: 'stretch',
        flexDirection: 'column',
        justifyContent: 'center',
        color: isActive && isDrawerOpen ? theme.palette.primary.contrastText : isError ? theme.palette.primary.contrastText : theme.palette.primary.main,
        background: isLocked && isActive && isDrawerOpen ? theme.palette.black.light4 : isError ? theme.palette.red.dark2 : isActive && isDrawerOpen ? theme.palette.athos.custom03 : 'transparent',
        transition: theme.transitions.create('all', {
            duration: isDrawerOpen ? 100 : 300,
            easing: theme.transitions.easing.sharp,
            delay: isDrawerOpen ? 0 : 100,
        }),
        svg: {
            width: '32px',
            height: '32px',
            fill: isLocked
                ? theme.palette.black.light
                : isError ? theme.palette.primary.contrastText
                    : isActive && isDrawerOpen && theme.palette.primary.contrastText,
            color: isLocked
                ? theme.palette.black.light
                : isError ? theme.palette.primary.contrastText
                    : isActive && isDrawerOpen
                        ? theme.palette.primary.contrastText
                        : theme.palette.primary.main,
            transition: theme.transitions.create('all', {
                duration: isDrawerOpen ? 100 : 300,
                easing: theme.transitions.easing.sharp,
                delay: isDrawerOpen ? 0 : 100,
            }),
            path: {
                fill: isLocked
                    ? theme.palette.black.light
                    : isError ? theme.palette.primary.contrastText
                        : isActive && isDrawerOpen && theme.palette.primary.contrastText,
                stroke: isLocked
                    ? 'none'
                    : isActive && isDrawerOpen && 'none',
            },
        },
        '& p': {
            fontWeight: 400,
            fontSize: '12px',
        },
    }
));

export const SectionContainer = styled(Box)({
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
});

export const SectionDrawer = styled(Drawer,
    {
        shouldForwardProp: (prop) => prop !== 'drawerWidth',
    }
)<
    {
        drawerWidth: number;
    }>
    (
        (
            {
                theme,
                drawerWidth
            }
        ) => (
            {
                zIndex: 2,
                flexShrink: 0,
                width: drawerWidth,
                '& .MuiDrawer-paper': {
                    width: drawerWidth,
                    position: 'relative',
                    boxSizing: 'border-box',
                    background: theme.palette.primary.contrastText,
                    borderRight: `1px solid ${theme.palette.athos.custom08}`
                },
            }
        )
    );
