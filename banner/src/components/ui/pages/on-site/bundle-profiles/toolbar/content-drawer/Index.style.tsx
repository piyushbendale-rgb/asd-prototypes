import theme from '@/components/theme';
import MuiAppBar from '@mui/material/AppBar';
import { styled } from '@mui/material/styles';
import { appLayout } from '@/store/app-config/slice';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiToolbar from '@/components/ui/common/elements/data-display/Toolbar';

export const AppBar = styled(MuiAppBar)(
    {
        height: '68px',
        display: 'flex',
        boxShadow: 'none',
        position: 'sticky',
        flexDirection: 'row',
        paddingRight: '0 !important',
        backgroundColor: theme.palette.primary.contrastText,
        transition: theme.transitions.create(['width', 'margin'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
        }),
        '& > div:nth-of-type(1)': {
            padding: '0',
            borderRight: 'none',
            boxSizing: 'border-box',
            width: `${appLayout.CAMPAIGN_DRAWER_WIDTH}px`,
            marginLeft: `${(appLayout.MAIN_NAVIGATION_COLLAPSED_WIDTH) + 1}px`,
            '& > div:nth-of-type(1)': {
                padding: '0',
                width: '287px',
                background: theme.palette.primary.contrastText,
                borderRight: `1.2px solid ${theme.palette.athos.custom08}`,
                borderBottom: `1.2px solid ${theme.palette.athos.custom08}`
            }
        },
        '& > div:nth-of-type(2)': {
            height: '68px',
            width: '100vw',
            background: theme.palette.primary.contrastText,
            borderBottom: `1.2px solid ${theme.palette.athos.custom08}`,
            [theme.breakpoints.down('tabmin')]: {
                minWidth: '640px'
            }
        }
    }
);

export const TopNavItems = styled(Box)({
    gap: '24px',
    display: 'flex',
    alignItems: 'center',
    'button:not(.MuiIconButton-root)': {
        paddingLeft: '16px',
        paddingRight: '16px',
    },
    '& .MuiIconButton-root': {
        padding: '0px',
        '& svg': {
            width: '24px',
            height: '24px',
            color: theme.palette.athos.custom02,
        },
    },
    '& svg': {
        width: '20px',
        height: '20px',
        color: theme.palette.athos.custom02
    },
    '& p': {
        fontSize: '14px',
        fontWeight: '500',
        color: theme.palette.athos.custom02,
    },
});

export const Toolbar = styled(MuiToolbar)({
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
});

export const HeaderButton = styled(Box)({
    display: 'flex',
    textDecoration: 'none',
    flexDirection: 'column',
    alignItems: 'flex-start',
    '& svg': {
        width: '20px',
        height: '20px',
        color: theme.palette.greyColor.dark2,
    },
    '& p': {
        fontSize: '14px',
        fontWeight: '500',
        color: theme.palette.greyColor.dark2,
    },
});
