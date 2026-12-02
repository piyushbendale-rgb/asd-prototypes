import theme from '@/components/theme';
import { styled, FormControlLabel } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Chip from '@/components/ui/common/elements/data-display/Chip';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MuiRadioGroup from '@/components/ui/common/elements/input/RadioGroup';

export const ProductWrapper = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'dimmed'
    }
)<
    {
        dimmed?: boolean;
    }
>(
    (
        {
            dimmed
        }
    ) => (
        {
            width: '100%',
            opacity: dimmed ? 0.5 : 1,
            filter: dimmed ? 'grayscale(0.2)' : 'none',
            cursor: 'pointer',
            '.MuiPaper-root': {
                width: '100%',
                borderRadius: '8px'
            },
            '.MuiCardContent-root': {
                width: '100%',
                flexBasis: '100%',
                minHeight: '200px',
                '[data-id=product-card-wrapper]': {
                    display: 'flex',
                    overflow: 'hidden',
                    borderRadius: '8px 8px 0 0',
                    '& > div:nth-of-type(1), & > div:nth-of-type(2)': {
                        width: '100%'
                    },
                    '& p:first-of-type': {
                        display: 'block',
                        fontWeight: 500,
                        whiteSpace: 'normal',
                        overflow: 'visible',
                        wordBreak: 'break-word',
                        color: theme.palette.athos.main,
                        '& span': {
                            whiteSpace: 'normal',
                            wordBreak: 'break-word',
                        },
                    },
                },
                '& .MuiTypography-root': {
                    overflow: 'hidden',
                    fontSize: '12px',
                    fontWeight: 400,
                    lineHeight: '150%',
                    fontStyle: 'normal',
                    whiteSpace: 'nowrap',
                    textOverflow: 'ellipsis',
                    color: theme.palette.athos.custom02,
                },
                '& img': {
                    maxWidth: '86px',
                },
            }
        }
    )
);

export const ChipWrapper = styled(Box)({
    padding: '8px',
    borderRadius: '4px'
});

export const Container = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'isPinnedProduct'
    }
)<
    {
        isPinnedProduct?: boolean

    }
>(
    (
        {
            isPinnedProduct
        }
    ) => (
        {
            width: '100%',
            display: 'flex',
            overflow: 'hidden',
            position: 'relative',
            cursor: isPinnedProduct !== undefined ? 'pointer' : 'default',
            '& >  div': {
                width: '100%',
                background: theme.palette.primary.contrastText,
                border: `1px solid ${theme.palette.athos.custom08}`,
                '&::after': {
                    top: 0,
                    left: 0,
                    content: '""',
                    width: '100%',
                    height: '8px',
                    position: 'absolute',
                    borderRadius: '4px 4px 0 0 ',
                    background: isPinnedProduct ? theme.palette.athos.custom03 : 'transparent'
                }
            }
        }
    )
);

export const ChipContainer = styled(Box)({
    padding: '8px 14px',
    borderTop: `1px solid ${theme.palette.athos.custom08}`,
});

export const ChipItem = styled(Chip)({
    width: '100%',
    fontWeight: 400,
    display: 'flex',
    fontSize: '12px',
    lineHeight: '18px',
    borderRadius: '4px',
    alignItems: 'center',
    padding: '4px 8px',
    color: theme.palette.athos.custom03,
    background: theme.palette.lightBlue.light5,
});

export const ProductLabel = styled(Typography)({
    height: '20px',
    float: 'right',
    marginTop: '8px',
    maxWidth: '100%',
    fontSize: '12px',
    minWidth: '27px',
    fontWeight: '700',
    marginRight: '8px',
    lineHeight: '20px',
    padding: '0px 5px',
    textAlign: 'center',
    borderRadius: '4px',
    display: 'inline-block',
    color: theme.palette.greyColor.dark2,
    background: theme.palette.deepPurple.accent1
});

export const ProductPinButton = styled(Button,
    {
        shouldForwardProp: (prop) => prop !== 'isPinned' && prop !== 'hasUnpinningRuleApplied'
    }
)<
    {
        isPinned?: boolean
    }
>(
    (
        {
            isPinned
        }
    ) => (
        {
            gap: '4px',
            left: '5px',
            border: 'none',
            padding: '8px',
            display: 'flex',
            fontSize: '12px',
            fontWeight: '500',
            alignItems: 'center',
            position: 'absolute',
            justifyContent: 'center',
            top: isPinned ? '5px' : '5px',
            borderRadius: '4px',
            background: isPinned
                ? theme.palette.athos.custom03
                : theme.palette.athos.custom07,
            color: isPinned
                ? theme.palette.primary.contrastText
                : theme.palette.athos.custom03,
            '&:hover': {
                background: isPinned
                    ? theme.palette.primary.dark
                    : theme.palette.athos.custom07,
                '& > div': {
                    display: 'block'
                }
            },
            svg: {
                width: '16px',
                height: '16px',
                marginTop: '2px',
                fill: isPinned ? theme.palette.primary.contrastText : theme.palette.athos.custom03
            }
        }
    )
);

export const PinContainer = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'isPinnedProduct'
    }
)<
    {
        isPinnedProduct?: boolean

    }
>(
    (
        {
            isPinnedProduct
        }
    ) => (
        {
            width: '100%',
            display: 'flex',
            padding: '4px 8px',
            alignItems: 'center',
            justifyContent: 'flex-end',
            borderRadius: '4px 4px 0 0 ',
            background: isPinnedProduct ? theme.palette.athos.custom03 : 'transparent',
        }
    )
);

export const PinBox = styled(Box)(({ theme }) => ({
    left: '0',
    top: '27px',
    width: '140px',
    display: 'none',
    borderRadius: '4px',
    position: 'absolute',
    backgroundColor: theme.palette.primary.contrastText,
    border: `1px solid ${theme.palette.athos.custom08}`,
    '& > button': {
        borderRadius: 0,
        border: 'none',
        width: '100%',
        height: '36px',
        fontWeight: '700',
        justifyContent: 'flex-start',
        color: theme.palette.athos.custom02,
        background: theme.palette.primary.contrastText,
        '&:hover': {
            border: 'none',
            background: theme.palette.athos.custom08,
        },
        '&:last-of-type': {
            borderBottom: 'none',
        },
    },
}));

export const RadioGroup = styled(MuiRadioGroup)({
    padding: '4px',
    width: '126px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#0D47A1'
});

export const RadioLabel = styled(FormControlLabel, {
    shouldForwardProp: (prop) => prop !== 'isSelected'
})<
    {
        isSelected: boolean
    }
>((
    {
        theme,
        isSelected
    }
) => (
    {
        width: '50%',
        margin: '0px',
        padding: '0px',
        height: '26px',
        justifyContent: 'center',
        ...(isSelected ? { background: theme.palette.primary.contrastText, borderRadius: '4px' } : {}),
        '& > span:nth-of-type(1)': {
            display: 'none'
        },
        '&& > span:nth-of-type(2)': {
            width: '70%',
            fontSize: '12px',
            fontWeight: '500',
            overflow: 'hidden',
            textAlign: 'center',
            WebkitLineClamp: '1',
            textOverflow: 'ellipsis',
            ...(isSelected
                ? { color: theme.palette.athos.custom03 }
                : { color: theme.palette.primary.contrastText }
            )
        },
    }
));

export const ButtonContainer = styled(Typography, {
    shouldForwardProp: (prop) => prop !== 'isTagPresent'
})<
    {
        isTagPresent: boolean
    }
>((
    {
        theme,
        isTagPresent
    }
) => (
    {
        width: '100%',
        display: 'flex',
        padding: '10px 0',
        justifyContent: 'center',
        background: theme.palette.primary.contrastText,
        borderTop: `1px solid ${theme.palette.athos.custom08}`,
        ...(isTagPresent ? {} : { position: 'absolute', bottom: 0 }),
        button: {
            fontWeight: 400,
            fontSize: '14px',
            padding: '0 16px',
            lineHeight: '20px',
            textAlign: 'center',
            color: theme.palette.athos.custom03,
        }
    }
));
