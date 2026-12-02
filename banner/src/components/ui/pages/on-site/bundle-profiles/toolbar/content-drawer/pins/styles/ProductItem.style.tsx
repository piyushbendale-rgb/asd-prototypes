import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import { alpha, styled, FormControlLabel } from '@mui/material';
import MuiPopover from '@/components/ui/common/elements/utils/Popover';
import MuiButton from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MuiRadioGroup from '@/components/ui/common/elements/input/RadioGroup';

export const Button = styled(MuiButton)({
    padding: '16px',
    background: theme.palette.athos.custom04,
    ':hover': {
        background: theme.palette.blueGrey.light5
    }
});

export const Container = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'isPinnedProduct' && prop !== 'isShowPinForm'
    }
)<
    {
        isPinnedProduct?: boolean,
        isShowPinForm?: boolean

    }
>(
    (
        {
            isPinnedProduct,
            isShowPinForm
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
                marginBottom: '8px',
                background: (isPinnedProduct || isShowPinForm)
                    ? alpha(theme.palette.info.main, 0.04)
                    : theme.palette.primary.contrastText,
                border: (isPinnedProduct || isShowPinForm)
                    ? `1px solid ${theme.palette.athos.custom03}`
                    : `1px solid ${theme.palette.athos.custom08}`,
                '&::after': {
                    top: 0,
                    left: 0,
                    content: '""',
                    width: '100%',
                    height: '8px',
                    position: 'absolute',
                    borderRadius: '8px 8px 0 0 ',
                    background: isPinnedProduct
                        ? theme.palette.athos.custom03
                        : 'transparent'
                }
            }
        }
    )
);

export const ProductAction = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'pinFormOpen'
    }
)<
    {
        pinFormOpen?: boolean

    }
>(
    (
        {
            pinFormOpen
        }
    ) => (
        {
            width: '32px',
            height: '30px',
            padding: '4px 8px',
            borderRadius: '4px',
            background: pinFormOpen ? theme.palette.primary.contrastText : '#E2ECF8',
            svg: {
                width: '16px',
                fill: pinFormOpen ? theme.palette.red.dark2 : theme.palette.athos.custom03,
            }
        }
    )
);

export const PinContainer = styled(Box)({
    display: 'flex',
    marginTop: '-9px',
    marginLeft: '-9px',
    padding: '4px 8px',
    alignItems: 'center',
    background: theme.palette.athos.custom03,
    width: '100%',
    borderRadius: '8px 8px 0 0 ',
    justifyContent: 'space-between',
});

export const ProductPinAction = styled(Box)(
    {
        gap: '4px',
        top: '-2px',
        left: '-5px',
        width: '32px',
        height: '30px',
        display: 'flex',
        padding: '4px 8px',
        position: 'relative',
        alignItems: 'center',
        borderRadius: '0 0 8px 8px',
        justifyContent: 'space-between',
        background: theme.palette.athos.custom03,
        span: {
            fontWeight: 500,
            fontSize: '12px',
            lineHeight: '20px',
            color: theme.palette.primary.contrastText
        },
        svg: {
            width: '16px',
            height: '16px',
            marginTop: '5px',
            fill: theme.palette.primary.contrastText
        },
        '&:hover': {
            background: theme.palette.primary.dark,
            borderRadius: '4px',
            width: 'auto'
        }
    }
);

export const Popover = styled(MuiPopover)({
    '& > .MuiPaper-root': {
        width: 352,
        maxHeight: 400,
        padding: '16px',
        overflowY: 'auto',
        border: `1px solid ${theme.palette.athos.custom08}`
    }
});

export const FilterItem = styled(Box)({
    display: 'flex',
    cursor: 'pointer',
    minHeight: '40px',
    padding: '4px 10px',
    alignItems: 'center',
    span: {
        width: '22px',
        height: '22px',
        padding: '2px 10px 0 0'
    },
    p: {
        fontWeight: 500,
        fontSize: '14px',
        lineHeight: '20px',
        color: theme.palette.athos.custom02
    },
    '&:hover': {
        background: theme.palette.deepPurple.accent1
    }
});

export const FilterHeader = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'nestedItems'
    }
)<
    {
        nestedItems?: boolean

    }
>(
    (
        {
            nestedItems
        }
    ) => (
        {
            fontWeight: 500,
            display: 'flex',
            fontSize: '14px',
            minHeight: '40px',
            alignItems: 'center',
            padding: '10px 15px 10px 0',
            justifyContent: 'space-between',
            opacity: nestedItems ? '1' : '0.5',
            color: theme.palette.athos.custom02,
            cursor: nestedItems ? 'pointer' : 'not-allowed',
            borderBottom: `1px solid ${theme.palette.athos.custom08}`
        }
    )
);

export const ProductLabel = styled(Typography)({
    top: '-5px',
    right: '7px',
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
    borderRadius: '8px',
    position: 'absolute',
    display: 'inline-block',
    color: theme.palette.greyColor.dark2,
    background: theme.palette.deepPurple.accent1,
});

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
        '& > span:nth-of-type(2)': {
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
