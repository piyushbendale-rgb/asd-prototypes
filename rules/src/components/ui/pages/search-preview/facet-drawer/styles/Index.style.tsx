import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiDrawer from '@/components/ui/common/elements/navigation/Drawer';

export const Drawer = styled(MuiDrawer)({
    zIndex: 1300,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    '& .MuiDrawer-paper': {
        width: '320px'
    }
});

export const Header = styled(Box)({
    width: '100%',
    display: 'flex',
    padding: '24px',
    marginBottom: '24px',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    '& > p:nth-of-type(1)': {
        width: '100%',
        fontSize: '16px',
        fontWeight: '700',
        lineHeight: '28px',
        color: theme.palette.athos.custom05
    },
    '&  button:nth-of-type(1)': {
        padding: 0,
        color: theme.palette.athos.custom02
    }
});

export const Footer = styled(Box)({
    bottom: 0,
    zIndex: 1,
    width: '100%',
    padding: '24px',
    position: 'fixed',
    backgroundColor: theme.palette.primary.contrastText,
    borderTop: `1px solid ${theme.palette.athos.custom08}`,
    '&&& button:nth-of-type': {
        backgroundColor: theme.palette.athos.custom05
    },
    '&&& button:nth-of-type(2)': {
        marginLeft: '10px',
        color: theme.palette.athos.custom05,
        border: `1px solid ${theme.palette.athos.custom05}`,
    }
});
