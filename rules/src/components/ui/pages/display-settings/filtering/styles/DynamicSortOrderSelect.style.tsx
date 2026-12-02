import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    gap: '8px',
    width: 'auto',
    marginBottom: 0,
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'row',
});

export const DynamicSortOrderLabel = styled('label')(({ theme }) => ({
    fontSize: '14px',
    fontWeight: 500,
    color: theme.palette.athos.custom06
}));
