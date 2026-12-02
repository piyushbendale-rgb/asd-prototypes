import theme from '@/components/theme';
import { styled } from '@mui/material/styles';
import { AppBar as MuiAppBar } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiToolbar from '@/components/ui/common/elements/data-display/Toolbar';

export const Container = styled(Box)({
    margin: 0,
    padding: 0,
    minHeight: '100vh',
});

export const AppBar = styled(MuiAppBar,
    {
        shouldForwardProp: (prop) => prop !== 'contentDrawerOpen',
    }
)<
    {
        contentDrawerOpen?: boolean;
    }
>((
    {
        contentDrawerOpen
    }
) => (
    {
        position: 'relative',
        color: theme.palette.primary.main,
        background: theme.palette.primary.contrastText,
        svg: {
            cursor: 'pointer',
        },
        [theme.breakpoints.down('laptop')]: {
            minWidth: typeof contentDrawerOpen === 'undefined'
                ? '100%'
                : contentDrawerOpen
                    ? '1171px'
                    : '1064px',
        }
    }
));

export const Toolbar = styled(MuiToolbar)({
    paddingLeft: '0 !important',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    '& > svg:first-of-type, & > a:first-of-type': {
        height: '64px',
        display: 'flex',
        minWidth: '73px',
        alignItems: 'center',
        justifyContent: 'center',
        borderRight: `1px solid ${theme.palette.athos.custom08}`
    }
});


export const ToolbarInfoAndActions = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'toolbarWidth',
    }
)<
    {
        toolbarWidth: number;
    }
>((
    {
        toolbarWidth
    }
) => (
    {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        '& > div:first-of-type': {
            width: toolbarWidth ? toolbarWidth : '288px',
            height: '64px',
            display: 'flex',
            padding: '8px 16px',
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'center',
            borderRight: `1px solid ${theme.palette.athos.custom08}`,
            '& > p:first-of-type': {
                fontSize: '12px',
                fontWeight: '500',
                color: theme.palette.athos.custom02,
                maxWidth: toolbarWidth ? `calc(${toolbarWidth}px - 49px)` : '250px',
            },
            '& > p:nth-of-type(2)': {
                fontSize: '16px',
                fontWeight: '500',
                minHeight: '24px',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',
                color: theme.palette.athos.custom05,
                maxWidth: toolbarWidth ? `calc(${toolbarWidth}px - 49px)` : '250px',
            }
        },
    }
));

export const EditorActions = styled(Box)({
    '&&&': {
        backgroundColor: 'transparent',
    },
    '& button:first-of-type': {
        color: 'inherit',
        marginRight: '16px'
    }
});

export const EditorContainer = styled(Box)({
    display: 'flex',
    height: 'calc(100vh - 65px)'
});
