import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const WarningMessage = styled(Box)({
    fontSize: '12px',
    minHeight: '20px',
    fontWeight: '400',
    lineHeight: '20px',
    letterSpacing: '0.4px',
    color: theme.palette.orange.main,
});

export const SubSection = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'shadow' && prop !== 'checked',
    
}
)<
    {
        shadow?: boolean,
        checked?: boolean
    }
>((
    {
        shadow = false,
        checked = false
    }
) => (
    {
        margin: '8px 20px',
        '& .MuiFormHelperText-root': {
            minHeight: 'auto'
        },
        ...(shadow ? (checked
            ? {
                borderRadius: '4px',
                background: 'rgba(33, 150, 243, 0.08)',
                border: `1px solid ${theme.palette.athos.custom03}`
            }
            : {
                borderRadius: '4px',
                background: theme.palette.primary.contrastText,
                border: `1px solid ${theme.palette.athos.custom07}`
            })
            : {}
        )
    }
));

export const DividerLine = styled(Box)({
  height: '1px',
  width: '100%',
  margin: '8px 0',
  background: theme.palette.athos.custom08,
});

export const FieldRow = styled(Box) ({
  gap: 16,
  width: '60%',
  display: 'flex',
  marginBottom: 0,
  margin: '8px 20px',
  justifyContent: 'space-between',
});

export const TitleBox = styled(Box)({
    gap: '10px',
    display: 'flex',
    alignItems: 'center',
    alignSelf: 'stretch'
});

export const InputLabel = styled(Typography)({
    display: 'flex',
    fontWeight: 400,
    fontSize: '12px',
    lineHeight: '150%',
    marginBottom: '4px',
    alignItems: 'center',
});

export const Title = styled(Typography)({
    flexGrow: 1,
    fontSize: '16px',
    fontWeight: '500',
    lineHeight: '28px',
    color: theme.palette.athos.main,
});

export const FormControl = styled(MuiFormControl)({
    width: '48%',
    marginBottom: '8px',
    position: 'relative',
    '& label': {
        fontSize: '14px',
        fontWeight: '600',
        lineHeight: '22px',
        marginBottom: '8px',
        color: theme.palette.athos.custom02,
    },
  '& .MuiFormHelperText-root': {
   marginTop: 0,
}
});
