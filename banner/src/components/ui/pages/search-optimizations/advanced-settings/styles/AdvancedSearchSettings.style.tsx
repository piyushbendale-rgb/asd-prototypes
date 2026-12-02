import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const FieldRow = styled(Box) ({
  gap: 16,
  width: '60%',
  display: 'flex',
  marginBottom: 0,
  margin: '8px 20px',
  justifyContent: 'space-between',
});

export const InputLabel = styled(Typography)({
    display: 'flex',
    fontWeight: 400,
    fontSize: '12px',
    lineHeight: '150%',
    marginBottom: '4px',
    alignItems: 'center',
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
