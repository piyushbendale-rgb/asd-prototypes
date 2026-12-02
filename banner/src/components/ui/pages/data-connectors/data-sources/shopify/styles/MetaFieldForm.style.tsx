import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiChip from '@/components/ui/common/elements/data-display/Chip';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';

export const FieldBox = styled(Box)({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    alignSelf: 'stretch',
    borderRadius: '4px',
    padding: '0 8px 0 4px'
});

export const InputLabel = styled(Typography)({
    display: 'flex',
    fontWeight: 400,
    fontSize: '12px',
    lineHeight: '150%',
    marginBottom: '4px',
    alignItems: 'center'
});

export const HelperText = styled(Typography)({
    fontSize: '12px',
    marginTop: '6px',
    fontWeight: '400',
    lineHeight: '10px',
    color: theme.palette.athos.custom01
});

export const AutoCompleteWithChip = styled(Autocomplete)({
    '&& .MuiInputBase-root': {
        minHeight: '38px',
        maxHeight: '100%',
        height: '100%',
    }
});

export const Chip = styled(MuiChip)({
    height: '22px',
    fontSize: '12px',
    fontWeight: '400',
    lineHeight: '150%',
    borderRadius: '4px',
    margin: '0 !important',
    color: theme.palette.red.contrastText,
    background: theme.palette.primary.main,
    svg: {
        fill: theme.palette.red.contrastText
    }
});

export const Title = styled(Typography)({
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '14px',
    fontWeight: 400,
    lineHeight: '24px',
    marginTop: '16px',
    color: theme.palette.text.primary
});
