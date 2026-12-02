import theme from '@/components/theme';
import { styled, alpha } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Header = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  paddingBottom: '12px',
  justifyContent: 'space-between',
  borderBottom: `1px solid ${theme.palette.athos.custom07}`,
});

export const Heading = styled(Typography)({
  fontWeight: 600,
  fontSize: '16px',
  color: theme.palette.athos.main,
});

export const Row = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '48px',
  paddingTop: '12px',
});

export const CardSection = styled(Box)({
  minWidth: '200px',

  '& p:first-of-type': {
    fontWeight: 600,
    fontSize: '12px',
    marginBottom: '4px',
    textTransform: 'uppercase',
    color: theme.palette.athos.custom02,
  },

  '& p:last-of-type': {
    fontSize: '14px',
    fontWeight: 400,
    color: theme.palette.athos.custom02,
  },
});

export const Container = styled(Box)({
  width: '100%',
  padding: '24px',
  paddingBottom: '10px',
  background: theme.palette.dev.custom05,
});

export const Content = styled(Box)({
  width: '100%',
  padding: '24px',
  borderRadius: '4px',
  background: theme.palette.primary.contrastText,
  border: `1px solid ${theme.palette.athos.custom07}`,
  button: {
    minWidth: '210px',
    '&.MuiButton-contained': {
      color: theme.palette.primary.contrastText,
      background: theme.palette.deepOrange.dark4,
      borderColor: theme.palette.deepOrange.dark4,
      '&:hover': {
        color: theme.palette.primary.contrastText,
        background: alpha(theme.palette.deepOrange.dark4, 0.85),
        borderColor: alpha(theme.palette.deepOrange.dark4, 0.85)
      }
    }
  }
});
