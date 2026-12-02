import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Chip from '@/components/ui/common/elements/data-display/Chip';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Container = styled(Box)({
    flex: 1,
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column',
    padding: '16px 0px 16px 16px'
});

export const Title = styled(Typography)({
    fontSize: '14px',
    fontWeight: '500',
    marginBottom: '16px',
    display: 'inline-block',
    color: theme.palette.primary.main
});

export const RecommendedWrapper = styled(Box)({
    flex: 1,
    minHeight: 0,
    overflowY: 'auto',
    paddingRight: '16px',
    position: 'relative'
});

export const RecommendationContainer = styled(Box)({
    height: 'auto',
    padding: '16px',
    marginTop: '16px',
    minHeight: '500px',
    borderRadius: '8px',
    backgroundColor: '#F7F8FB', //TODO: Color not available in palette
    border: `1px solid ${theme.palette.greyColor.light2}`
});

export const RecommendedProductsContainer = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'loading' && prop !== 'noData'
    }
)<
    {
        loading?: boolean;
        noData?: boolean;
    }
>(
    (
        {
            loading,
            noData
        }
    ) => (
        {
            gap: '8px',
            maxWidth: '100%',
            display: (loading || noData) ? 'flex' : 'grid',
            ...((!loading && noData) && {
                height: '100%',
            }),
            gridAutoRows: '1fr',
            position: 'relative',
            boxSizing: 'border-box',
            WebkitBoxPack: 'center',
            justifyContent: 'center',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))'
        }
    )
);

export const RecommendationHeader = styled(Box)({
    gap: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
});

export const NoProductsFound = styled(Box)({
    gap: '12px',
    padding: '24px',
    display: 'flex',
    height: '300px',
    margin: '0 auto',
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'center',
    svg: {
        fontSize: '74px'
    },
    'p:nth-of-type(1)': {
        fontWeight: 600,
        color: theme.palette.athos.custom02
    },
    'p:nth-of-type(2)': {
        maxWidth: '50%',
        fontSize: '14px',
        textAlign: 'center',
        color: theme.palette.athos.custom02
    }
});

export const ProductWrapper = styled(Box)({
    width: '31%',
    cursor: 'pointer',
    '.MuiPaper-root': {
        width: '100%'
    },
    '.MuiCardContent-root': {
        width: '100%',
        flexBasis: '100%',
        '[data-id=product-card-wrapper]': {
            display: 'block',
            '& > div:nth-of-type(1), & > div:nth-of-type(2)': {
                width: '100%'
            }
        }
    }
});

export const ChipItem = styled(Chip)({
    color: theme.palette.primary.main,
    background: theme.palette.athos.custom07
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
            left: '4px',
            border: 'none',
            padding: '8px',
            display: 'flex',
            fontSize: '14px',
            fontWeight: '700',
            alignItems: 'center',
            position: 'absolute',
            justifyContent: 'center',
            top: isPinned ? '0' : '2px',
            borderRadius: isPinned ? '0 0 4px 4px' : '4px',
            background: isPinned
                ? theme.palette.athos.custom08
                : theme.palette.primary.dark,
            color: isPinned
                ? theme.palette.primary.dark
                : theme.palette.primary.contrastText,
            '&:hover': {
                background: isPinned
                    ? theme.palette.athos.custom08
                    : theme.palette.primary.dark,
                color: isPinned
                    ? theme.palette.primary.dark
                    : theme.palette.primary.contrastText,
                '& > div': {
                    display: 'block'
                }
            },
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
            background: theme.palette.athos.custom08
        },
        '&:last-of-type': {
            borderBottom: 'none'
        },
    },
}));

export const Note = styled(Box)({
    gap: '6px',
    width: '100%',
    padding: '12px 32px',
    height: 'max-content',
    display: 'inline-flex',
    justifyContent: 'start',
    alignItems: 'flex-start',
    background: alpha(theme.palette.info.main, 0.12),
    '& span': {
        fontSize: '14px',
        fontWeight: '600',
        lineHeight: '20px',
        color: theme.palette.greyColor.dark2
    },
    '& p': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '22px',
        color: theme.palette.greyColor.dark2
    }
});
