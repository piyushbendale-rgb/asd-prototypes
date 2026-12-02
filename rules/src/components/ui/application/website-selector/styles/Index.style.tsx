import theme from '@/components/theme';
import { Box, styled, TooltipProps } from '@mui/material';
import MuiPopper from '@/components/ui/common/elements/utils/Popper';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import CommonTooltip from '@/components/ui/common/elements/data-display/Tooltip';

export const Container = styled(Box)({
  width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
});

export const WebsiteTitle = styled(Typography)({
  fontWeight: 500,
  fontSize: '10px',
  lineHeight: '22px',
  color: theme.palette.athos.custom02,
});

export const AddressBox = styled(Box)({
  width: '100%',
  height: '100%',
  display: 'flex',
  padding: '10px 16px',
  flexDirection: 'column',
});

export const WebsiteSelectButton = styled(Button)({
  padding: 0,
  height: '21px',
  fontWeight: '400',
  textAlign: 'left',
  fontFamily: '14px',
  justifyContent: 'space-between',
  color: theme.palette.primary.main,
  '&:hover': {
    boxShadow: 'none',
    backgroundColor: 'transparent',
  },
  '& > div:nth-of-type(1)': {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    '& > div:nth-of-type(1)': {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      '& span:nth-of-type(1)': {
        maxWidth: '148px',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
      }
    }
  }
});

export const Popper = styled(MuiPopper)({
  zIndex: 1999,
  width: '491px',
  marginTop: '10px',
  backgroundColor: 'white',
  margin: '14px 0px 0px -17px !important',
  border: '1px solid ' + theme.palette.athos.custom08,
  '&&& .MuiAutocomplete-popper': {
    width: '100% !important'
  }
});

export const AutocompleteContainer = styled(Box)({
  width: '100%',
  border: 'none',
  backgroundColor: theme.palette.primary.contrastText,
  '&&& .MuiAutocomplete-root': {
    padding: '16px 16px 0px 16px'
  },
  '& .MuiInputAdornment-root ': {
    marginRight: '0px'
  },
  '&&& .MuiInputBase-input': {
    padding: '2.5px 4px 2.5px 0px',
  },
  '&& .MuiInputBase-root.MuiOutlinedInput-root': {
    gap: '10px'
  },
  '&& ul': {
    margin: 0,
    padding: 0,
    maxHeight: 'none',
    position: 'relative',
    '& p': {
      marginTop: '10px'
    }
  },
  '&& .MuiAutocomplete-option[aria-disabled="true"]': {
    opacity: 1
  },
  '&&& .MuiAutocomplete-option[aria-selected="true"]': {
    backgroundColor: 'transparent'
  },
});

export const Tooltip = styled((
  {
    className,
    ...props
  }:
    TooltipProps
) => (
  <CommonTooltip {...props} classes={{ popper: className }} />
))({
  '& .MuiTooltip-tooltip': {
    fontSize: '14px',
    fontWeight: '500',
    padding: '7px 16px',
    backgroundColor: theme.palette.blueGrey.dark3
  }
});
