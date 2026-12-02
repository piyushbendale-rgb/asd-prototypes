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
    fontSize: '14px',
    minHeight: '62px',
    fontWeight: '500',
    lineHeight: '22px',
    alignItems: 'center',
    color: theme.palette.athos.main
});

export const Content = styled(Box)({
    padding: '0 16px',
    minHeight: '108px',
    overflow: 'hidden',
    position: 'relative',
    borderTop: `1px solid ${theme.palette.athos.custom08}`
});

export const ContentInner = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    '& > div': {
        width: '50%',
        padding: '0 16px',
        minHeight: '108px',
        '& > div:nth-of-type(1)': {
            display: 'flex',
            alignItems: 'center',
            padding: '16px 0 4px 0',
            justifyContent: 'space-between',
            p: {
                fontSize: '20px',
                fontWeight: '500',
                lineHeight: '28px',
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
        },
        p: {
            fontSize: '12px',
            fontWeight: '400',
            lineHeight: '20px',
            color: theme.palette.athos.custom02
        },
    },
    '& > div:nth-of-type(2)': {
        borderLeft: `1px solid ${theme.palette.athos.custom08}`,
    }
});
