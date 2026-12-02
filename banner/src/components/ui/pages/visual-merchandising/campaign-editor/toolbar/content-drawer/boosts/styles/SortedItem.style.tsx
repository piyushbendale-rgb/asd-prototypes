import theme from '@/components/theme';
import { BoostsType } from '@/enums/boosts-type';
import { styled, Chip as MuiChip } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';

export const NoDataContainer = styled(Box)({
    '& > div': {
        width: '140px',
        height: '34px'
    }
});

export const Chip = styled(MuiChip,
    {
        shouldForwardProp: (prop) => prop !== 'isBeaconBoostRule'
    }
)<
    {
        isBeaconBoostRule?: boolean
    }
>(({
    isBeaconBoostRule,
}) => ({
    fontSize: '12px',
    fontWeight: '500',
    padding: '2px 8px',
    borderRadius: '4px',
    height: '24px !important',
    background: isBeaconBoostRule ? theme.palette.purple.dark : theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    svg: {
        fill: theme.palette.primary.contrastText,
    },
}));

export const ChipContainer = styled(Box)({
    width: '140px',
    display: 'block'
});

export const ChipWrapper = styled(Box)({
    gap: '8px',
    width: '272px',
    left: '-132px',
    display: 'flex',
    flexWrap: 'wrap',
    marginTop: '8px',
    position: 'relative',
});

export const DragTitle = styled(Box)({
    gap: '8px',
    display: 'flex',
    alignItems: 'center',
    padding: '0 0 10px 16px',
    'svg': {
        cursor: 'grab'
    },
    '&& p': {
        width: '100%',
        fontWeight: 400,
        fontSize: '12px',
        whiteSpace: 'wrap',
        lineHeight: '20px',
        wordWrap: 'break-word',
        color: theme.palette.athos.custom02,
    }
});

export const Count = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'isBeaconBoostRule'
    }
)<
    {
        isBeaconBoostRule?: boolean
    }
>((
    {
        isBeaconBoostRule
    }
) => (
    {
        minWidth: '20px',
        height: '20px',
        display: 'flex',
        fontWeight: 400,
        fontSize: '12px',
        lineHeight: '20px',
        borderRadius: '50%',
        textAlign: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        color: theme.palette.primary.contrastText,
        backgroundColor: isBeaconBoostRule ? theme.palette.purple.dark : theme.palette.athos.custom03,
    }
));

export const SortingContainer = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'type'
    }
)<
    {
        type: BoostsType
    }
>((
    {
        type
    }
) => (
    {
        display: 'flex',
        alignItems: 'center',
        '& .MuiFormControl-root': {
            width: type === BoostsType.SUB_SORT ? '100px' : '101px',
        },
        '&& .MuiSelect-root.MuiInputBase-sizeSmall': {
            height: '32px'
        },
        '&& .MuiInputBase-root': {
            height: '32px !important',
            width: '100%',
            'svg': {
                top: '8px'
            }
        },
    }
));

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
        display: 'flex',
        paddingLeft: '8px',
        alignItems: 'flex-start',
        '&& .MuiInputBase-sizeSmall.MuiAutocomplete-inputRoot': {
            height: '32px !important'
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
            height: '32px',
        },
        '& .MuiAutocomplete-root': {
            width: '140px',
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
            height: '16px',
            width: '16px',
            padding: '14px',
        },
        'button': {
            maxWidth: 'inherit',
            height: '32px',
            width: '140px',
            '&:hover': {
                borderColor: theme.palette.athos.main
            },
            'svg': {
                transform: direction === 'asc' ? 'rotateX(180deg)' : '0deg',
            }
        },
        '& .MuiOutlinedInput-root': {
            height: '32px',
            width: '140px',
        }
    }
));

export const OrderButton = styled(Button)({
    '&:hover': {
        backgroundColor: theme.palette.blueGrey.light5,
        border: '1px solid ' + theme.palette.secondary.main
    }
});
