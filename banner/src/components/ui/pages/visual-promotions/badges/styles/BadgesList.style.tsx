import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const TableTitleContainer = styled(Box)({
  margin: 0,
  width: '100%',
  fontWeight: 700,
  padding: '0px 24px',
});

export const TableTitle = styled(Box)({
  fontWeight: 600,
  color: theme.palette.primary.main,
});

export const MarketingContainer = styled(Box)({
  marginTop: '15px',
  padding: '0px 24px',
});

export const Container = styled(Box)({
  padding: '10px 0',
  '.MuiTableContainer-root': {
    maxHeight: 'calc(100vh - 338px)'
  },
});
