import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    width: '100%',
    minHeight: 'calc(100vh - 176px)',
    background: theme.palette.dev.custom05,
    '& > :first-of-type': {
        width: 'auto',
        margin: '0 24px',
    }
});

export const Content = styled(Box)({
  padding: '24px',
  borderRadius: '4px',
  width: '100%',
  background: theme.palette.primary.contrastText,
});


export const Billing = styled(Box)({
    padding: '8px',
    borderRadius: '4px',
    border: `1px solid ${theme.palette.athos.custom08}`,
    'p:nth-of-type(1)': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        color: theme.palette.athos.main
    },
    'p:nth-of-type(2)': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '22px',
        marginBottom: '10px',
        color: theme.palette.athos.custom02
    }
});

export const Warning = styled(Box)({
    margin: '8px 0',
    fontSize: '14px',
    fontWeight: '400',
    lineHeight: '24px',
    borderRadius: '4px',
    padding: '5px 16px',
    color: theme.palette.athos.main,
    background: 'rgba(239, 108, 0, 0.08)'
});
