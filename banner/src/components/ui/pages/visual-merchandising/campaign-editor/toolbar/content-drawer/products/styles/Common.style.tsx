import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiPopover from '@/components/ui/common/elements/utils/Popover';
import MuiButton from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Button = styled(MuiButton)({
    padding: '16px',
    background: theme.palette.athos.custom04,
    ':hover': {
        background: theme.palette.blueGrey.light5
    }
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
            cursor: isPinnedProduct !== undefined ? 'pointer' : 'default',
            '& >  div': {
                width: '333px',
                marginBottom: '8px',
                background: isPinnedProduct ? alpha(theme.palette.info.main, 0.08) : theme.palette.primary.contrastText,
                border: isPinnedProduct ? `1px solid ${theme.palette.athos.custom03}` : `1px solid ${theme.palette.athos.custom08}`,
            }
        }
    )
);

export const ProductAction = styled(Box,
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
            float: 'left',
            width: '32px',
            height: '30px',
            padding: '4px 8px',
            borderRadius: '4px',
            margin: '6px 0 0 6px',
            background: isPinnedProduct ? theme.palette.athos.custom03 : theme.palette.orange.dark3,
            '&:hover': {
                background: isPinnedProduct ? theme.palette.athos.custom03 : theme.palette.orange.dark3
            },
            svg: {
                width: '16px',
                fill: theme.palette.primary.contrastText,
            }
        }
    )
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
