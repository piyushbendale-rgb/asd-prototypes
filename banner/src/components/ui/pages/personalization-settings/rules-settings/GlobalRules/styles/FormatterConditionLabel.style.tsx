import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const ConditionLabelContainer = styled(Box)({
    gap: '8px',
    display: 'flex',
    borderRadius: '4px',
    alignItems: 'center',
    paddingInline: '4px',
    justifyContent: 'space-between',
    background: theme.palette.red.contrastText,
    border: `1px solid ${theme.palette.blue.main}`
});

