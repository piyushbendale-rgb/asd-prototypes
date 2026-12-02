import theme from '@/components/theme';
import { Drawer } from '@mui/material';
import { styled } from '@mui/material/styles';
import Box from '@/components/ui/common/elements/layout/Box';

export const Section = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'isActive' && prop !== 'isError',
    }
)<
    {
        isActive: boolean;
        isError: boolean;
    }
>(
    (
        {
            isActive,
            isError
        }
    ) => (
        {
            height: '72px',
            display: 'flex',
            cursor: 'pointer',
            borderRadius: '4px',
            position: 'relative',
            'svg:nth-of-type(2)': {
                top: '4px',
                right: '4px',
                width: '16px',
                height: '16px',
                position: 'absolute',
                color: theme.palette.dev.custom03
            },
            alignItems: 'center',
            alignSelf: 'stretch',
            flexDirection: 'column',
            justifyContent: 'center',
            color: isActive ? theme.palette.primary.contrastText : theme.palette.primary.main,
            background: isActive ? theme.palette.primary.main : isError ? theme.palette.purple.light5 : 'transparent',
            'svg': {
                width: '32px',
                height: '32px',
                fill: isActive && theme.palette.primary.contrastText,
                color: isActive ? theme.palette.primary.contrastText : theme.palette.primary.main,
            },
            '& p': {
                fontSize: '12px',
                fontWeight: '400'
            },
        }
    )
);

export const SectionContainer = styled(Box)({
    gap: '8px',
    width: '100%',
    padding: '8px',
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
    }>(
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
                    background: theme.palette.deepPurple.accent1,
                },
            }
        )
    );
