import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Section = styled(Box)({
    padding: '8px 0',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`
});

export const Header = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'nounLabel',
    }
)<
    {
        nounLabel?: string | null;
    }
>((
    {
        nounLabel,
    }
) => (
    {
        display: 'flex',
        alignItems: 'center',
        alignSelf: 'stretch',
        gap: nounLabel ? '' : '8px',
    }
));

export const Title = styled(Typography)({
    fontWeight: 500,
    display: 'flex',
    fontSize: '12px',
    lineHeight: '28px',
    alignItems: 'center',
    justifyContent: 'flex-start',
    color: theme.palette.primary.main,
    svg: {
        cursor: 'pointer',
        fill: theme.palette.primary.main
    }
});
