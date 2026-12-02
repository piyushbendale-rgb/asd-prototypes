import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Section = styled(Box)({
    paddingBlock: '16px',
    borderBottom: '1px solid',
    borderColor: theme.palette.athos.custom07
});

export const Heading = styled(Typography)({
    fontWeight: 600,
    color: theme.palette.athos.main,
    display: 'flex',
    alignItems: 'center',
    gap: '4px'
});
