import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Heading = styled(Typography)({
    fontWeight: 600,
    color: theme.palette.athos.main
});

export const Container = styled(Typography)({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    '& > div': {
        gap: '8px',
        display: 'flex',
        padding: '12px 0'
    }
});

export const CardSection = styled(Typography)({
    padding: '0 24px 0 8px',
    borderRight: `1px solid ${theme.palette.athos.custom07}`,
    '& > p:nth-of-type(1)': {
        fontWeight: '600',
        color: theme.palette.athos.custom02
    },
    '& > p:nth-of-type(2)': {
        fontSize: '14px',
        fontWeight: '400',
        color: theme.palette.athos.custom02
    }
});

export const StatusLabel = styled(Typography,
    {
        shouldForwardProp: (prop) => prop !== 'highlighted',
    }
)<
    {
        highlighted?: boolean,
    }
>((
    {
        highlighted
    }
) => (
    {
        fontSize: '14px',
        maxWidth: '100%',
        fontWeight: '500',
        color: theme.palette.athos.custom02,
        backgroundColor: highlighted ? theme.palette.orange.accent : 'transparent',
        span: {
            fontWeight: 400,
            fontSize: '14px',
            marginLeft: '4px'
        }
    }
));

export const Section = styled(Box)({
    paddingBlock: '16px',
    borderBottom: '1px solid',
    borderColor: theme.palette.athos.custom07
});
