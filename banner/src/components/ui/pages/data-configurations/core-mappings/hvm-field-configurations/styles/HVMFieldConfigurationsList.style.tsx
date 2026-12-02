import { styled } from '@mui/material';
import MuiGrid from '@/components/ui/common/elements/layout/Grid';

export const Grid = styled(MuiGrid)({
  margin: 0,
  width: '100%',
});

export const DataTableContainer = styled(MuiGrid)({
  width: '100%',
  padding: '0 24px'
});

export const LabelBox = styled(MuiGrid)({
  display: 'flex',
  alignItems: 'center',
  '& > svg': {
    margin: '9px',
    width: '16px',
    height: '16px'
  },
  '& > div': {
    marginLeft: '8px'
  }
});
