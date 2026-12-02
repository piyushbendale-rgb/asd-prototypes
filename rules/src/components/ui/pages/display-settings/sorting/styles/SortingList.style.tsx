import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiGrid from '@/components/ui/common/elements/layout/Grid';

export const Grid = styled(MuiGrid)({
  margin: 0,
  width: '100%',
});

export const LinkContainer = styled(Box)({
  a: {
    div: {
      cursor: 'pointer',
      display: 'inline',
      color: theme.palette.primary.contrastText
    }
  }
});

export const DataTableContainer = styled(MuiGrid)({
  width: '100%',
  padding: '0 24px',

  '& > :nth-of-type(1) > :nth-of-type(2)': {
    display: 'none'
  },

  '& > :nth-of-type(2)': {
    '& > :nth-of-type(1)': {
      borderTop: `1px solid ${theme.palette.athos.custom08}`,

      '& thead': {
        display: 'none'
      },

      '& tr': {
        '& > :nth-of-type(1)': {
          width: '32px',
          minWidth: '32px',
          padding: '9.5px 17px 9.5px 33px',
          '& button': {
            '& svg': {
              width: '16px',
              height: '16px',
            },
          },
        },
        '& > :nth-of-type(2)': {
          paddingLeft: '8px'
        },
      },
    },

    '& > :nth-of-type(2)': {
      paddingLeft: '8px',
      transition: 'none'
    },
    '& tr, td': {
      transition: 'none'
    },
  },

  '& > :nth-of-type(3)': {
    marginTop: '17px',
  },

  '& .MuiTableContainer-root': {
    '& .MuiTableHead-root': {
      '& .MuiTableCell-root': {
        padding: '2px 17px',
      }
    },
    '& .MuiTableRow-root': {
      '& > :nth-of-type(1)': {
        overflow: 'unset',
        '& button:before': {
          left: '-15px',
        }
      }
    }
  }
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

export const FieldBox = styled(MuiGrid)({
  display: 'flex',
  alignItems: 'center',
  '& > :first-of-type': {
    display: 'flex',
    marginRight: '12px',
  }
});
