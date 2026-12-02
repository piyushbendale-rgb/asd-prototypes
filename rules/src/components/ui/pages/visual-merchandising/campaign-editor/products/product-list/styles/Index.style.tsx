import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Grid from '@/components/ui/common/elements/layout/Grid';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Container = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'contentDrawerOpen'
    }
)<
    {
        contentDrawerOpen?: boolean

    }
>(
    (
        {
            contentDrawerOpen
        }
    ) => (
        {
            width: '100%',
            display: 'flex',
            overflow: 'auto',
            position: 'relative',
            flexDirection: 'column',
            background: theme.palette.athos.custom08,
            [theme.breakpoints.down('laptop')]: {
                minWidth: contentDrawerOpen ? '723px' : '991px'
            },
        }
    )
);

export const TopContainer = styled(Box)({
    gap: '10px',
    width: '100%',
    display: 'flex',
    flexWrap: 'wrap',
    padding: '0 24px',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: theme.palette.primary.contrastText,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
});

export const LeftBanners = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'previewBanner'
    }
)<
    {
        previewBanner?: boolean

    }
>(
    (
        {
            previewBanner
        }
    ) => (
        {
            display: 'block',
            minWidth: previewBanner ? '150px' : '',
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


export const ProductPinButton = styled(Button,
    {
        shouldForwardProp: (prop) => prop !== 'isPinned' && prop !== 'hasUnpinningRuleApplied'
    }
)<
    {
        isPinned?: boolean
        hasUnpinningRuleApplied?: boolean

    }
>(
    (
        {
            isPinned,
            hasUnpinningRuleApplied
        }
    ) => (
        {
            top: isPinned ? '0' : '2px',
            left: '4px',
            border: 'none',
            display: 'flex',
            fontSize: '14px',
            fontWeight: '700',
            borderRadius: isPinned ? '0 0 4px 4px' : '4px',
            padding: '8px',
            alignItems: 'center',
            position: 'absolute',
            justifyContent: 'center',
            background:
                hasUnpinningRuleApplied
                    ? '#D2DEEB' // color not available in palette
                    : isPinned
                        ? theme.palette.athos.custom08
                        : theme.palette.primary.dark,
            color: hasUnpinningRuleApplied
                ? 'rgba(0, 0, 0, 0.57)'
                : isPinned
                    ? theme.palette.primary.dark
                    : theme.palette.primary.contrastText,
            '&:hover': {
                background:
                    hasUnpinningRuleApplied
                        ? '#D2DEEB' // color not available in palette
                        : isPinned
                            ? theme.palette.athos.custom08
                            : theme.palette.primary.dark,
                color: hasUnpinningRuleApplied
                    ? 'rgba(0, 0, 0, 0.57)'
                    : isPinned
                        ? theme.palette.primary.dark
                        : theme.palette.primary.contrastText,
                '& > div': {
                    display: 'block'
                }
            },
        }
    )
);

export const ProductRemoveButton = styled(Button)({
    top: '0',
    right: '0',
    border: 'none',
    fontSize: '14px',
    fontWeight: '500',
    background: 'none',
    position: 'absolute',
    color: theme.palette.red.dark2,
    '&:hover': {
        color: theme.palette.red.dark2
    }
});

export const ProductGrid = styled(Grid,
    {
        shouldForwardProp: (prop) => prop !== 'isLeftBannerPresent'
    }
)<
    {
        isLeftBannerPresent?: boolean

    }
>(
    (
        {
            isLeftBannerPresent
        }
    ) => (
        {
            gap: '8px',
            display: 'grid',
            position: 'relative',
            marginLeft: '0',
            maxWidth: '100%',
            marginTop: '8px',
            alignItems: 'stretch',
            boxSizing: 'border-box',
            justifyContent: 'center',
            width: isLeftBannerPresent ? 'calc(100% - 158px)' : '100%',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gridAutoRows: '1fr',
            '& [data-item-index]': {
                scrollMarginTop: '16px',
            },
        }
    )
);

export const VariantButton = styled(Button,
    {
        shouldForwardProp: (prop) => prop !== 'currentCampaignIndex' && prop !== 'variationColor',
    }
)<
    {
        currentCampaignIndex: boolean,
        variationColor?: string
    }
>((
    {
        currentCampaignIndex,
        variationColor = ''
    }
) => (
    {
        fontSize: '14px',
        fontWeight: '500',
        padding: '8px 16px',
        backgroundColor: currentCampaignIndex ? variationColor : theme.palette.athos.custom08,
        color: currentCampaignIndex ? theme.palette.primary.contrastText : theme.palette.athos.custom02,
        '&:hover': {
            backgroundColor: currentCampaignIndex ? variationColor : theme.palette.athos.custom08
        },
    }));

export const ProductListBox = styled(Box)({
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    minHeight: 0,
    gap: '10px',
    '& > div:nth-of-type(2)': {
        gap: '8px',
        marginTop: '0px'
    },
});

export const ProductListRow = styled(Box)({
    display: 'flex',
    flexDirection: 'row',
    flex: 1,
    minHeight: 0,
    gap: '8px',
});

export const ProductListContent = styled(Box)({
    position: 'relative',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    minHeight: 0,
    overflow: 'hidden',
});

export const VirtualScrollContainer = styled(Box)({
    flex: 1,
    minHeight: 0,
    overflowY: 'auto',
    overflowX: 'hidden',
    width: '100%',
    position: 'relative',
    padding: '4px 4px 4px 15px',
    contain: 'layout strict',
    willChange: 'transform',
    transform: 'translateZ(0)',
});

export const VirtualRow = styled(Box)({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    paddingBottom: '16px',
});

export const VirtualCard = styled(Box)({
    flexShrink: 0,
    scrollMarginTop: '16px',
    display: 'flex',
    height: 'auto'
});


export const LoadingIndicator = styled(Typography,
    {
        shouldForwardProp: (prop) => prop !== 'loading'
    }
)<
    {
        loading?: boolean
    }
>(
    (
        {
            loading
        }
    ) => (
        {
            minHeight: loading ? '64px' : '1px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: loading ? '16px 0' : '0',
        }
    )
);

export const LoadMoreBox = styled(Box)({
    display: 'flex',
    justifyContent: 'center',
    padding: '16px 0',
});

export const WarningNote = styled(Box)({
    gap: '6px',
    width: '100%',
    padding: '10px 16px',
    height: 'max-content',
    background: '#FFF4E5',
    display: 'inline-flex',
    justifyContent: 'start',
    alignItems: 'flex-start',
    span: {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        color: theme.palette.primary.main,
    },
    p: {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        color: theme.palette.primary.main,
    },
    a: {
        display: 'inline-block',
        textDecoration: 'underline'
    }
});

export const SlotChip = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'slotColor',
    }
)<
    {
        slotColor?: string
    }
>(
    ({ slotColor }) => ({
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        padding: '2px 4px',
        borderRadius: '4px',
        border: `1px solid ${slotColor}`,
        background: `${slotColor}20`,
        color: slotColor,
        fontSize: '12px',
        fontStyle: 'normal',
        fontWeight: 400,
        lineHeight: '150%',
        whiteSpace: 'nowrap',
    })
);

export const SlotIndexBadge = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'slotColor',
    }
)<
    {
        slotColor?: string
    }
>(
    ({ slotColor }) => ({
        width: '20px',
        height: '20px',
        borderRadius: '50%',
        background: slotColor,
        color: '#FFF',
        textAlign: 'center',
        fontSize: '12px',
        fontStyle: 'normal',
        fontWeight: 400,
        lineHeight: '20px',
    })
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

// estimateItemSize (370) minus the row's 16px padding, so a placeholder row measures as estimated.
export const ProductItemSkeleton = styled(Skeleton)({
    width: '100%',
    height: '354px',
    padding: '16px',
    transform: 'none',
    borderRadius: '8px',
    boxSizing: 'border-box',
    background: theme.palette.greyColor.light2,
});

