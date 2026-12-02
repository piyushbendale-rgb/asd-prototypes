import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const FlexBox = styled(Box)({
    gap: '16px',
    display: 'flex',
    padding: '8px 16px',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    color: theme.palette.athos.custom02
});

export const Container = styled(Box)({
    width: '100%',
    margin: '16px 0',
    borderRadius: '8px',
    border: `1px solid ${theme.palette.athos.custom07}`
});

export const Wrapper = styled(Box)({
    padding: '8px',
    borderBottom: `1px solid ${theme.palette.athos.custom07}`
});

export const ToolTipBox = styled(Box)({
    gap: '16px',
    display: 'flex',
    marginTop: '8px',
    padding: '8px 16px',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    color: theme.palette.athos.custom03
});

export const PlatformBox = styled(Box)({
    '& p:nth-of-type(1)': {
        fontWeight: 600
    },
    '& p:nth-of-type(2)': {
        marginTop: '8px'
    },
});

export const StatusBox = styled(FlexBox)({
    padding: '0 0 0 100px',
    '& p:nth-of-type(1)': {
        fontWeight: 600
    },
});
