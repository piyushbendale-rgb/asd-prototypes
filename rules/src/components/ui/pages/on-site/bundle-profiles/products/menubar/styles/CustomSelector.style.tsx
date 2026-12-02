import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const SeedContainer = styled(Box)({
    padding: '16px',
    borderRadius: '8px',
    backgroundColor: theme.palette.red.contrastText
});

export const SeedProductContainer = styled(Box)({
    marginTop: '16px',
    borderRadius: '4px',
    border: `1px solid ${theme.palette.greyColor.light2}`
});
