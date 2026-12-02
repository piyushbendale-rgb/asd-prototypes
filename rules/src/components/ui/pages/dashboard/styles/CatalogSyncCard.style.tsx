import theme from '@/components/theme';
import { alpha, styled } from '@mui/material/styles';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    borderRadius: '8px',
    background: theme.palette.primary.contrastText
});

export const Header = styled(Box)({
    display: 'flex',
    padding: '16px',
    minHeight: '62px',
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
            transition: 'all 0.3s',
            fill: theme.palette.athos.main
        }
    }
});

export const Content = styled(Box)({
    display: 'flex',
    padding: '0 16px',
    minHeight: '108px',
    alignItems: 'center',
    borderTop: `1px solid ${theme.palette.athos.custom08}`,
    '& > div': {
        width: '50%',
        padding: '16px',
        minHeight: '108px',
        '& > p:nth-of-type(1), & > p:nth-of-type(3)': {
            fontSize: '12px',
            fontWeight: '400',
            lineHeight: '20px',
            color: theme.palette.athos.custom02
        },
        '& > p:nth-of-type(2)': {
            margin: '8px 0',
            fontSize: '20px',
            fontWeight: '500',
            lineHeight: '20px',
            color: theme.palette.athos.main
        },
    },
    '& > div:nth-of-type(2)': {
        borderLeft: `1px solid ${theme.palette.athos.custom08}`,
        'p': {
            fontSize: '12px',
            fontWeight: '400',
            lineHeight: '20px',
            color: theme.palette.athos.custom02
        },
    }
});
