import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Title = styled(Typography)({
  fontSize: '14px',
  fontWeight: '500',
  color: theme.palette.primary.main,
});

export const ErrorContainer = styled(Box)({
  width: '100%',
  marginTop: '8px',
  fontSize: '14px',
  color: theme.palette.dev.custom03,
});

export const InlineBox = styled(Box)({
  gap: '10px',
  width: '100%',
  padding: '16px',
  height: '188px',
  display: 'flex',
  gridArea: 'Inline',
  borderRadius: '4px',
  border: '1px solid #D2DEEB',
  background: theme.palette.primary.contrastText,
});

export const BannerContainer = styled(Box)({
  padding: '8px',
});

export const HorizontalBanner = styled(Box,
  {
    shouldForwardProp: (prop) => prop !== 'active',
  }
)<
  {
    active?: boolean;
  }
>(
  (
    {
      active
    }
  ) => (
    {
      width: '528px',
      height: '44px',
      display: 'flex',
      fontWeight: 500,
      fontSize: '14px',
      cursor: 'pointer',
      lineHeight: '22px',
      marginBottom: '8px',
      textAlign: 'center',
      borderRadius: '4px',
      alignItems: 'center',
      justifyContent: 'center',
      border: active ? `1px solid ${theme.palette.athos.custom03}` : 'inherit',
      color: active ? theme.palette.athos.custom03 : theme.palette.athos.custom02,
      backgroundColor: active ? alpha(theme.palette.athos.custom03 as string, 0.12) : theme.palette.dev.custom05,
    }
  )
);

export const LeftBanner = styled(Box,
  {
    shouldForwardProp: (prop) => prop !== 'active',

  }
)<
  {
    active?: boolean;
  }
>(
  (
    {
      active
    }
  ) => (
    {
      width: '110px',
      height: '188px',
      fontWeight: 500,
      display: 'flex',
      fontSize: '14px',
      cursor: 'pointer',
      lineHeight: '22px',
      marginBottom: '8px',
      textAlign: 'center',
      borderRadius: '4px',
      alignItems: 'center',
      justifyContent: 'center',
      border: active ? `1px solid ${theme.palette.athos.custom03}` : 'inherit',
      color: active ? theme.palette.athos.custom03 : theme.palette.athos.custom02,
      backgroundColor: active ? alpha(theme.palette.athos.custom03 as string, 0.12) : theme.palette.dev.custom05,
    }
  )
);

export const CenterBannerContainer = styled(Box)({
  gap: '8px',
  width: '100%',
  height: '188px',
  fontWeight: 600,
  display: 'flex',
  fontSize: '14px',
  lineHeight: '22px',
  marginBottom: '8px',
  textAlign: 'center',
  borderRadius: '4px',
  alignItems: 'flex-start',
  justifyContent: 'center',
  color: theme.palette.greyColor.dark3,
});

export const FilledBanner = styled(Box,
  {
    shouldForwardProp: (prop) => prop !== 'active',
  }
)<
  {
    active?: boolean;
  }
>(
  (
    {
      active
    }
  ) => (
    {
      width: '100%',
      height: '100%',
      fontWeight: 500,
      display: 'flex',
      fontSize: '14px',
      cursor: 'default',
      lineHeight: '22px',
      textAlign: 'center',
      borderRadius: '4px',
      marginBottom: '8px',
      alignItems: 'center',
      justifyContent: 'center',
      color: theme.palette.black.light,
      border: active ? `1px solid ${theme.palette.black.light}` : 'inherit',
    }
  )
);

export const ActiveBanner = styled(Box,
  {
    shouldForwardProp: (prop) => prop !== 'active',
  }
)<
  {
    active?: boolean;
  }
>(
  (
    {
      active
    }
  ) => (
    {
      width: '100%',
      height: '100%',
      fontWeight: 600,
      display: 'flex',
      fontSize: '14px',
      cursor: 'pointer',
      lineHeight: '22px',
      textAlign: 'center',
      borderRadius: '4px',
      marginBottom: '8px',
      alignItems: 'center',
      justifyContent: 'center',
      border: active ? `1px solid ${theme.palette.athos.custom03}` : 'inherit',
      color: active ? theme.palette.athos.custom03 : theme.palette.athos.custom02,
      backgroundColor: active ? alpha(theme.palette.athos.custom03 as string, 0.12) : theme.palette.dev.custom05,
    }
  )
);


export const EmptyBanner = styled(Box,
  {
    shouldForwardProp: (prop) => !['available', 'active'].includes(prop.toString())
  }
)<
  {
    available?: boolean;
    active?: boolean;
  }
>(
  (
    {
      available,
      active
    }
  ) => (
    {
      width: '100%',
      height: '100%',
      fontWeight: 500,
      display: 'flex',
      fontSize: '14px',
      lineHeight: '22px',
      marginBottom: '8px',
      textAlign: 'center',
      borderRadius: '4px',
      alignItems: 'center',
      justifyContent: 'center',
      color: theme.palette.athos.custom02,
      cursor: available ? 'pointer' : 'default',
      border: active ? `1px solid ${theme.palette.athos.custom03}` : '1px dashed #D2DEEB',
      backgroundColor: available ? theme.palette.dev.custom05 : theme.palette.primary.contrastText,
    }
  )
);

export const NoInlineBanner = styled(Box)({
  width: '100%',
  height: '100%',
  fontWeight: 500,
  display: 'flex',
  padding: '16px',
  fontSize: '14px',
  lineHeight: '22px',
  gridArea: 'Inline',
  marginBottom: '8px',
  textAlign: 'center',
  borderRadius: '4px',
  alignItems: 'center',
  justifyContent: 'center',
  color: theme.palette.athos.custom02,
  border: '1px solid #D2DEEB',
  gap: '5px',
  svg: {
    color: theme.palette.athos.custom02,
    height: '15px',
    width: '15px'
  }
});
