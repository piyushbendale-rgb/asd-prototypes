import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    width: '100%',
    display: 'inline-flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    padding: '24px 24px 24px 24px',
    '@media (max-height: 920px)': {
        padding: '24px 24px 24px 20px'
    }
});

export const Wrapper = styled(Box)({
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
});

export const Content = styled(Box)({
    gap: '8px',
    width: '100%',
    display: 'inline-flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    '& > p:nth-of-type(1)': {
        width: '100%',
        height: '32px',
        fontSize: '24px',
        fontWeight: '500',
        lineHeight: '32px',
        color: theme.palette.primary.main
    },
    '& > p:nth-of-type(2)': {
        width: '100%',
        maxWidth: '90%',
        height: 'auto',
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '24px',
        color: theme.palette.athos.custom02
    }
});
