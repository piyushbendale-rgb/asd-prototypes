import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    maxWidth: '920px',
    margin: '0 auto'
});

export const ErrorContainer = styled(Box)({
    padding: '16px',
    margin: '24px 0',
    borderRadius: '4px',
    background: '#FFF3E0',
    p: {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '20px',
        color: theme.palette.athos.main
    }
});

export const TitleBox = styled(Box)({
    marginBottom: '8px',
    '& > p:nth-of-type(1)': {
        fontSize: '16px',
        fontWeight: '500',
        lineHeight: '28px',
        color: theme.palette.athos.main
    },
    '& > p:nth-of-type(2)': {
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '20px',
        color: theme.palette.athos.custom02
    }
});

export const Wrapper = styled(Box)({
    maxWidth: '100%',
    minHeight: '194px',
    margin: '0 0 20px 0'
});

export const Card = styled(Box)({
    width: '100%',
    padding: '8px 16px',
    borderRadius: '4px',
    margin: '0 0 100px 0',
    background: theme.palette.dev.custom05,
    border: `1px solid ${theme.palette.athos.custom08}`,
    '& > div': {
        gap: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start'
    }
});

export const TitleCard = styled(Box)({
    fontSize: '14px',
    fontWeight: '500',
    lineHeight: '28px',
    color: theme.palette.athos.main
});
