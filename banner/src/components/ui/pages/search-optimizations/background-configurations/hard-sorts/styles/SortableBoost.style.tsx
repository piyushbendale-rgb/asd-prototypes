import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import CommonChip from '@/components/ui/common/elements/data-display/Chip';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';
import CommonIconButton from '@/components/ui/common/elements/input/Button/IconButton';

export const SortingContainer = styled(Box)({
    width: '15%',
    display: 'flex',
    alignItems: 'center',
    '& .MuiFormControl-root': {
        width: '100%',
    },
    '&& .MuiSelect-root.MuiInputBase-sizeSmall': {
        height: '38px'
    },
    '&& .MuiInputBase-root': {
        width: '100%',
        height: '38px !important'
    },
});

export const IconDrag = styled(Box)({
    svg: {
        width: '20px',
        height: '20px',
        cursor: 'grab',
        margin: '10px 10px 0',
        fill: theme.palette.athos.custom02
    }
});

export const NoDataContainer = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'hasError'
})<
    {
        hasError?: boolean
    }
>((
    {
        hasError
    }
) => (
    {
        width: '100%',
        '& > div:nth-of-type(1)': {
            width: '100%',
            height: '38px',
            border: `1px solid ${hasError ? theme.palette.error.main : 'transparent'}`,
        },
        '& > div:nth-of-type(2)': {
            width: '100%',
            marginTop: '8px',
            fontSize: '12px',
            minHeight: '20px',
            fontWeight: '400',
            marginLeft: '2px',
            lineHeight: '20px',
            letterSpacing: '0.4px',
            color: theme.palette.error.main
        }
    }
));

export const ChipContainer = styled(Box)({
    width: '100%',
    display: 'block'
});

export const SortingOptionsContainer = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'direction'
    }
)<
    {
        direction: string
    }
>((
    {
        direction
    }
) => (
    {
        gap: '8px',
        width: '45%',
        display: 'flex',
        paddingLeft: '8px',
        alignItems: 'center',
        '&& .MuiInputBase-sizeSmall.MuiAutocomplete-inputRoot': {
            height: '38px !important'
        },
        '&& .MuiChip-root ': {
            height: '16px'
        },
        '&& .Mui-focused': {
            '& .MuiInputBase-sizeSmall': {
                height: 'auto',
            }
        },
        '& .MuiButtonBase-root MuiButton-root': {
            height: '38px',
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
            flexWrap: 'wrap'
        },
        '& .MuiIconButton-root': {
            height: '16px',
            width: '16px',
            padding: '14px'
        },
        'button': {
            height: '38px',
            width: '140px',
            maxWidth: 'inherit',
            '&:hover': {
                borderColor: theme.palette.athos.main
            },
            'svg': {
                transform: direction === 'asc' ? 'rotateX(180deg)' : '0deg'
            }
        },
        '& .MuiOutlinedInput-root': {
            height: '38px',
            width: '100%'
        }
    }
));

export const SkeletonBox = styled(Box)({
    width: '100%',
    minHeight: '66px',
    span: {
        width: '100%',
        height: '38px',
        transform: 'none'
    }
});

export const Chip = styled(CommonChip)({
    fontSize: '12px',
    fontWeight: '500',
    maxWidth: '300px',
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
    padding: '0 43px',
    position: 'relative'
});

export const ConditionFormControl = styled(MuiFormControl)({
    width: '40%',
    padding: '0px',
    display: 'flex',
    position: 'relative',
    flexDirection: 'row',
    alignItems: ' center',
    '& .MuiAutocomplete-root': {
        width: '100%',
        button: {
            padding: '5px'
        }
    }
});

export const OrderButton = styled(Button)({
    width: '100% !important',
    '&:hover': {
        backgroundColor: theme.palette.blueGrey.light5,
        border: '1px solid ' + theme.palette.secondary.main
    }
});;

export const Container = styled(Box)({
    display: 'flex',
    alignItems: 'flex-start'
});

export const IconButton = styled(CommonIconButton)({
    marginBottom: '28px',
    svg: {
        width: '18px',
        height: '18px',
        fill: theme.palette.red.dark2
    }
});
