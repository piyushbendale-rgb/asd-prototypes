import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import CustomNoDataBox from '@/components/ui/common/no-data-box/Index';
import MuiChip from '@/components/ui/common/elements/data-display/Chip';
import Button from '@/components/ui/common/elements/input/Button/Index';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const Card = styled(Box)({
    width: '100%',
    maxWidth: '100%',
    borderRadius: '4px',
    border: `1px solid ${theme.palette.athos.custom07}`,
    background: theme.palette.primary.contrastText,
    padding: '16px 24px',
    marginBottom: '16px',
    '& .MuiInputBase-root': {
        background: theme.palette.primary.contrastText,
    },
    '& > p:first-of-type': {
        color: theme.palette.primary.main,
        fontSize: '16px',
        fontWeight: 500,
        lineHeight: '150%',
        marginBottom: '10px'
    },
    '& > p:nth-of-type(2)': {
        color: theme.palette.athos.custom02,
        fontSize: '14px',
        fontWeight: 400,
        lineHeight: '22px',
        marginBottom: '10px'
    }
});

export const SectionBox = styled(Box)({
    padding: '8px',
    borderRadius: '4px',
    border: `1px solid ${theme.palette.athos.custom07}`,
    alignSelf: 'stretch',
    alignItems: 'center',
    '& > p:first-of-type': {
        color: theme.palette.primary.main,
        fontSize: '12px',
        fontWeight: 400,
        lineHeight: '150%'
    }
});

export const ChipItems = styled(Box)({
    gap: '4px',
    display: 'flex',
    flexWrap: 'wrap',
    maginBottom: '4px',
    borderRadius: '4px',
    background: theme.palette.athos.custom07
});

export const NoDataBox = styled(CustomNoDataBox)({
    '&&& > p': {
        margin: 0
    }
});

export const Chip = styled(MuiChip)({
    height: '24px',
    fontSize: '12px',
    padding: '0 8px',
    margin: '7px 4px',
    fontWeight: '500',
    lineHeight: '20px',
    borderRadius: '4px',
    color: theme.palette.primary.main,
    background: theme.palette.primary.contrastText,
    border: 'none',
    svg: {
        fill: theme.palette.primary.main
    }
});

export const AddButton = styled(Button)({
    height: '26px',
    marginRight: '8px',
    padding: '2px 12px'
});

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    marginBottom: '8px',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    '& label': {
        fontSize: '14px',
        fontWeight: '600',
        lineHeight: '22px',
        marginBottom: '8px',
        color: theme.palette.athos.custom02
    },
    '& .MuiFormHelperText-root': {
        marginTop: 0,
    },
    '& .MuiInputBase-input': {
        background: theme.palette.primary.contrastText
    }
});
