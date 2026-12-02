import { styled } from '@mui/system';
import Box from '@/components/ui/common/elements/layout/Box';

export const Cursor = styled(Box,
  {
    shouldForwardProp: (prop) => prop !== 'index',
  }
)<
  {
    index?: number;
  }
>(
  (
    {
      theme,
      index
    }
  ) => (
    {
      opacity: 0,
      minWidth: '5px',
      display: 'flex',
      cursor: 'pointer',
      ...(index === 0
        ? {
          marginRight: '10px',
          position: 'absolute',
          height: '100%',
          left: '-10px',
        }
        : {
          marginLeft: '10px',
          height: 'auto',
          position: 'relative',
        }),
      alignItems: 'center',
      flexDirection: 'column',
      backgroundColor: theme.palette.greyColor.dark2,
      '&:hover': {
        opacity: 1,
        background: theme.palette.greyColor.light2,
      },
      '&.active': {
        opacity: 1,
        background: theme.palette.greyColor.dark2
      },
    }
  )
);
