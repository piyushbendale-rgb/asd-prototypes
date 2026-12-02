import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import { appLayout } from '@/store/app-config/slice';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiDrawer from '@/components/ui/common/elements/navigation/Drawer';
import CommonListItemButton from '@/components/ui/common/elements/data-display/List/ListItemButton';

export const NavigationContainer = styled(Box)({
    display: 'flex',
    height: '100%'
});

export const Drawer = styled(MuiDrawer)(
    {
        '& > div': {
            overflowX: 'hidden',
            borderRight: 'none',
            '&::-webkit-scrollbar': {
                width: '5px',
                height: '5px',
            },
        },
        '&  ul': {
            height: '100%',
            paddingTop: 0,
            color: theme.palette.primary.contrastText,
            backgroundColor: theme.palette.primary.main,
            width: appLayout.MAIN_NAVIGATION_COLLAPSED_WIDTH + 'px',
            '& a': {
                height: '72px',
                display: 'block',
                textDecoration: 'none',
                color: theme.palette.primary.contrastText,
                '@media (max-height: 720px)': {
                    height: '60px',
                },
                '@media (max-height: 610px)': {
                    height: '50px',
                },
            }
        },
    }
);

export const DrawerHeader = styled(Box)(
    {
        height: '71px',
        display: 'flex',
        minHeight: '69px',
        alignItems: 'center',
        padding: '22px 18.73px',
        ...theme.mixins.toolbar,
        justifyContent: 'flex-start',
        color: theme.palette.deepPurple.contrastText,
        width: `${appLayout.MAIN_NAVIGATION_COLLAPSED_WIDTH}px`,
        backgroundColor: theme.palette.primary.contrastText,
        borderRight: `1px solid ${theme.palette.athos.custom08}`,
        '& a': {
            width: '24px',
            height: '24px',
            marginLeft: '5px'
        },
        '& button': {
            color: theme.palette.deepPurple.contrastText
        }
    }
);

export const ListItemButton = styled(CommonListItemButton,
    {
        shouldForwardProp: (prop) => prop !== 'isSelected',
    }
)<
    {
        isSelected: boolean,
    }
>((
    {
        theme,
        isSelected,
    }
) => (
    {
        margin: 0,
        height: '72px',
        minHeight: '72px',
        padding: '16px 28px',
        boxSizing: 'border-box',
        justifyContent: 'center',
        backgroundColor: isSelected ? theme.palette.accent1.main : theme.palette.primary.main,
        color: isSelected ? theme.palette.deepPurple.contrastText : theme.palette.deepPurple.light,
        '@media (max-height: 720px)': {
            height: '60px',
            minHeight: '60px',
        },
        '@media (max-height: 610px)': {
            height: '50px',
        },
        '&:hover': {
            backgroundColor: isSelected ? theme.palette.accent1.main : theme.palette.black.light4,
        },
        '& > div:nth-of-type(1)': {
            minWidth: 0,
            marginRight: '0',
            justifyContent: 'center',
            color: theme.palette.primary.contrastText,
            '& svg': {
                width: '32px',
                height: '32px',
                fill: isSelected ? theme.palette.deepPurple.contrastText : theme.palette.deepPurple.light,
                path: {
                    fill: isSelected ? theme.palette.deepPurple.contrastText : theme.palette.deepPurple.light,
                },
                '@media (max-height: 720px)': {
                    width: '24px',
                    height: '24px',
                },
            },
        },
        '& > div:nth-of-type(2)': {
            visibility: 'hidden'
        }
    }
));

export const MenuBox = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'isHovered'
    }
)<
    {
        isHovered?: boolean | null,

    }
>(
    (
        {
            isHovered
        }
    ) => (
        {
            '& > div': {
                backgroundColor: isHovered && alpha(theme.palette.red.darkContrastText, 0.18)
            }
        }
    )
);

export const MarketingIcon = styled(Box)(
    {
        top: '12px',
        right: '12px',
        position: 'absolute'
    }
);
