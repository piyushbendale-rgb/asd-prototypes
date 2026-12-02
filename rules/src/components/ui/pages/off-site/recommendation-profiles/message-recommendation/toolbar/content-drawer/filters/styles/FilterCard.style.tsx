import theme from '@/components/theme';
import { styled, Chip as MuiChip } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const Container = styled(Box)({
    width: '100%',
    borderRadius: '4px',
    marginBottom: '16px',
    border: `1px solid ${theme.palette.athos.custom08}`
});

export const Header = styled(Box)({
    gap: '8px',
    padding: '8px',
    display: 'flex',
    alignItems: 'center',
    alignSelf: 'stretch',
    justifyContent: 'space-between',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    'div': {
        gap: '8px',
        display: 'flex',
        alignItems: 'center',
        'p': {
            fontSize: '12px',
            fontWeight: 400,
            color: theme.palette.athos.custom02
        },
        'svg': {
            width: '16px',
            height: '16px',
            color: theme.palette.athos.custom02
        },
    },
    'svg': {
        width: '16px',
        height: '16px',
        cursor: 'pointer',
        color: theme.palette.dev.custom03
    },
});

export const ContentBox = styled(Box)({
    gap: '4px',
    width: '100%',
    display: 'flex',
    padding: '4px 8px 8px',
    flexDirection: 'column',
    alignItems: 'flex-start'
});

export const FilterFieldRow = styled(Box)({
    gap: '4px',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    '& .MuiFormControl-root': {
        minWidth: 0
    },
    '&&& .MuiFormControl-root:first-of-type': {
        flex: '7 1 0',
        width: '160px'
    },
    '&&& .MuiFormControl-root:last-of-type': {
        flex: '3 1 0',
    },
    '&& .MuiSelect-root.MuiInputBase-sizeSmall': {
        height: '32px'
    },
    '&& .MuiInputBase-root': {
        height: '32px !important',
        '& svg': {
            top: '8px',
        },
    },
});

export const OperandContainer = styled(Box)({
    gap: '8px',
    width: '100%',
    display: 'flex',
    alignItems: 'flex-start',
    '&& .MuiInputBase-sizeSmall.MuiAutocomplete-inputRoot': {
        height: '32px !important'
    },
    '&& .MuiChip-root ': {
        height: '16px'
    },
    '&& .Mui-focused': {
        '& .MuiInputBase-sizeSmall': {
            height: 'auto'
        }
    },
    '& .MuiAutocomplete-root': {
        width: '100%',
        '& .MuiChip-root': {
            height: '20px',
            display: 'flex',
            fontSize: '10px',
            padding: '0px 8px',
            borderRadius: '4px',
            alignItems: 'center',
            color: theme.palette.primary.contrastText,
            backgroundColor: theme.palette.primary.main,
            svg: {
                width: '16px',
                height: '16px',
                color: 'inherit',
                marginLeft: '8px',
            }
        },
        '& .MuiAutocomplete-tag + span ': {
            display: 'none'
        }
    },
    '&& .MuiAutocomplete-inputRoot': {
        flexWrap: 'wrap',
    },
    '& .MuiIconButton-root': {
        width: '16px',
        height: '16px',
        padding: '14px',
    },
    'button': {
        height: '32px',
        width: '140px',
        maxWidth: 'inherit',
        '&:hover': {
            borderColor: theme.palette.athos.main
        },
    },
    '& .MuiOutlinedInput-root': {
        height: '32px'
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
        fill: theme.palette.primary.contrastText
    }
});

export const ChipWrapper = styled(Box)({
    gap: '8px',
    width: '100%',
    display: 'flex',
    flexWrap: 'wrap',
    marginTop: '8px',
    position: 'relative'
});

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    label: {
        fontSize: '12px',
        fontWeight: '500',
        lineHeight: '28px',
        color: theme.palette.athos.custom02
    }
});

export const Skeleton = styled(Box)({
    width: '100%',
    height: '32px',
    borderRadius: '4px',
    backgroundColor: theme.palette.greyColor.light
});

export const NoDataContainer = styled(Box)({
    width: '100%'
});

export const ErrorContainer = styled(Box)({
    fontSize: '12px',
    marginTop: '4px',
    color: theme.palette.error.main,
    '& p': {
        margin: 0,
        fontSize: '12px',
    },
});
