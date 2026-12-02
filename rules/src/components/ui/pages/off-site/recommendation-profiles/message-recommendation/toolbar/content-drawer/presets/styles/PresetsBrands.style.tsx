import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import { alpha, styled, Chip as MuiChip } from '@mui/material';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    '& .MuiFormHelperText-root': {
        minHeight: 'auto'
    },
    label: {
        fontSize: '12px',
        fontWeight: '500',
        lineHeight: '28px',
        color: theme.palette.athos.custom02
    }
});

export const Chip = styled(MuiChip)({
    fontSize: '12px',
    fontWeight: '500',
    padding: '2px 8px',
    borderRadius: '4px',
    height: '24px !important',
    background: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    svg: {
        fill: theme.palette.primary.contrastText,
    },
});

export const ChipWrapper = styled(Box)({
    gap: '4px',
    display: 'flex',
    flexWrap: 'wrap',
    marginTop: '4px'
});

export const ImageMediaContainer = styled(Box)({
    gap: '5px',
    display: 'flex',
    alignItems: 'center',
    '& div:nth-of-type(1)': {
        flexShrink: 0,
        maxWidth: '40px',
        img: {
            width: '24px',
            height: '24px',
            borderRadius: '4px'
        }
    },
    p: {
        fontSize: '12px',
        wordWrap: 'break-word',
        color: alpha(theme.palette.red.darkContrastText, 0.57)
    }
});
