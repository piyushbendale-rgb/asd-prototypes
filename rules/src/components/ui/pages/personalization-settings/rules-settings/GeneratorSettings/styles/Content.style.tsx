import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const TopSection = styled(Box)({
    gap: '12px',
    display: 'flex',
    marginBlock: '16px',
    justifyContent: 'flex-end',
});

export const Heading = styled(Typography)({
    fontWeight: 600,
    paddingTop: '8px',
    marginBottom: '16px',
    color: theme.palette.athos.main,
    borderTop: `1px solid ${theme.palette.athos.custom08}`
});

export const FlexBox = styled(Box)({
    gap: '8px',
    display: 'flex',
    justifyContent: 'space-between',
    '& label': {
        fontSize: '12px'
    }
});

export const Subtitle = styled(Typography)({
    fontSize: '14px',
    fontWeight: 400
});
