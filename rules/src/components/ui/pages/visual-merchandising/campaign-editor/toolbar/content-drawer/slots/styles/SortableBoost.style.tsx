import theme from '@/components/theme';
import { styled, Chip as MuiChip } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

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
        backgroundColor: isBeaconBoostRule ? theme.palette.purple.dark : theme.palette.athos.custom03
    }
));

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

export const ChipContainer = styled(Box)({
    width: '100%',
    display: 'block'
});

export const ChipWrapper = styled(Box)({
    gap: '8px',
    width: '100%',
    display: 'flex',
    flexWrap: 'wrap',
    marginTop: '8px',
    position: 'relative'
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

export const SortingContainer = styled(Box)({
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

export const SortingOptionsContainer = styled(Box)(
    {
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
        '& .MuiButtonBase-root MuiButton-root': {
            height: '32px'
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

export const NoDataContainer = styled(Box)({
    width: '100%',
    '& > div': {
        width: '100%',
        padding: '8px',
        height: '34px',
        display: 'flex',
        justifyContent: 'center',
    },
    '&&& p': {
        width: 'auto'
    }
});

export const NoRuleCreated = styled(Box)({
    gap: '8px',
    padding: '4px',
    display: 'flex',
    flexWrap: 'wrap',
    fontSize: '12px',
    margin: '4px 8px',
    alignSelf: 'stretch',
    alignItems: 'flex-start',
    alignContent: 'flex-start',
    color: theme.palette.athos.custom13,
    backgroundColor: theme.palette.athos.custom07
});

export const ContentBox = styled(Box)({
    gap: '4px',
    width: '100%',
    display: 'flex',
    padding: '4px 8px',
    flexDirection: 'column',
    alignItems: 'flex-start'
});
