import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const AlertBox = styled(Box)({
    padding: '12px 16px',
    marginBottom: '16px',
    borderRadius: '4px',
    background: theme.palette.primary.contrastText
});

export const AlertHeader = styled(Box)({
    fontWeight: 600,
    fontSize: '14px',
    lineHeight: '28px',
    color: theme.palette.athos.custom05
});

export const AlertContent = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'alertCount'
})<
    {
        alertCount?: boolean
    }
>((
    {
        theme,
        alertCount
    }
) => ({
    ...(alertCount ? { display: 'flex' } : { display: 'block' }),
    span: {
        display: 'flex',
        a: {
            textDecorationLine: 'underline',
            color: theme.palette.athos.custom03
        }
    },
    '& > p:nth-of-type(1)': {
        fontWeight: 600,
        fontSize: '14px',
        lineHeight: '28px',
        color: theme.palette.athos.custom05
    },
    '& p': {
        fontWeight: 500,
        fontSize: '14px',
        lineHeight: '22px',
        color: theme.palette.athos.custom02,
        ...(alertCount ? { paddingLeft: '10px' } : {}),
    }
}));

export const HybridAlertBox = styled(Box)({
    padding: '8px 16px',
    marginBottom: '16px',
    borderRadius: '4px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: theme.palette.purple.light5,
    '& p': {
        fontWeight: 500,
        fontSize: '14px',
        lineHeight: '22px',
        color: theme.palette.purple.dark3,
    },
    svg: {
        path: {
            fill: theme.palette.purple.dark3,
        }
    }
});
