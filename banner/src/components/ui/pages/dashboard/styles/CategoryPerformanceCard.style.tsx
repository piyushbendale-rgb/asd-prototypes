import theme from '@/components/theme';
import { alpha, styled } from '@mui/material/styles';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    borderRadius: '8px',
    overflow: 'hidden',
    background: theme.palette.primary.contrastText
});

export const Wrapper = styled(Box)({
    width: '100%',
    display: 'block',
    overflow: 'hidden',
    position: 'relative'
});

export const Header = styled(Box)({
    display: 'flex',
    padding: '16px',
    minHeight: '74px',
    alignItems: 'center',
    justifyContent: 'space-between',
    p: {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        color: theme.palette.athos.main
    },
    a: {
        width: '30px',
        height: '30px',
        display: 'flex',
        borderRadius: '8px',
        alignItems: 'center',
        justifyContent: 'center',
        background: alpha(theme.palette.info.main, 0.12),
        '&:hover': {
            background: alpha(theme.palette.info.main, 0.30),
        },
        svg: {
            width: '15px',
            height: '15px',
            fill: theme.palette.athos.main
        }
    }
});

export const Content = styled(Box)({
    width: '100%',
    padding: '16px',
    display: 'block',
    minHeight: '72px',
    borderTop: `1px solid ${theme.palette.athos.custom08}`,
    '& > div': {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        p: {
            fontSize: '20px',
            fontWeight: '500',
            lineHeight: '28px',
            color: theme.palette.athos.main
        },
        svg: {
            width: '24px',
            height: '24px',
            fill: theme.palette.blueGrey.light3
        }
    },
    p: {
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '20px',
        color: theme.palette.athos.custom02
    },
});
