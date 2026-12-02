import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import CardMedia from '@/components/ui/common/elements/surface/CardMedia';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const IFrameContainer = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'height' && prop !== 'width'
    }
)<
    {
        height: string | number;
    }
>(
    (
        {
            height,
        }
    ) => (
        {
            width: '100%',
            height: '100%',
            overflow: 'hidden',
            position: 'relative',
            iframe: {
                width: '100%',
                border: 'none',
                height: height,
                overflow: 'hidden',
                objectFit: 'contain'
            }
        }
    )
);

export const ImageBox = styled(CardMedia)({
    height: '100%',
    maxWidth: '100%',
    maxHeight: '187px',
    width: '100%',
    objectFit: 'contain',
});

export const HTMLBox = styled(Box)({
    width: '100%',
    height: '100%',
    overflow: 'auto',
});

export const Container = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isLeftbanner' && prop !== 'isInline' && prop !== 'isPinningEnabled',
})<
    {
        isLeftbanner?: boolean;
        isInline?: boolean;
        isPinningEnabled?: boolean;
    }
>
    (
        (
            {
                isLeftbanner,
                isInline,
                isPinningEnabled
            }
        ) => ({
            overflow: 'hidden',
            borderRadius: '4px',
            position: 'relative',
            height: isLeftbanner ? '366px' : '100%',
            minHeight: isInline ? '222px' : 'auto',
            background: theme.palette.primary.contrastText,
            minWidth: isPinningEnabled ? 'calc(100% - 15px)' : '100%',
            ...(isLeftbanner && {
                a: {
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    img: {
                        width: '100px',
                    }
                }
            }),
            ...(isInline && {
                a: {
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    img: {
                        height: '187px'
                    }
                }
            }),
            ':hover div[data-name="overlay-banner"]': {
                display: 'flex',
            },
        })
    );

export const HoverOverlay = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isInline',
})<
    {
        isInline: boolean;
    }
>
    (
        (
            {
                isInline
            }
        ) => (
            {
                width: '100%',
                height: '100%',
                display: 'flex',
                minHeight: '150px',
                alignItems: 'center',
                justifyContent: 'center',
                containerName: 'overlay',
                containerType: 'inline-size',
                ...(isInline && { minHeight: '100px', minWidth: '100%', position: 'relative' }),
            }
        )
    );

export const Overlay = styled(Box)({
    top: 0,
    left: 0,
    gap: '10px',
    width: '100%',
    height: '100%',
    display: 'none',
    fontSize: '1.2rem',
    textAlign: 'center',
    position: 'absolute',
    alignItems: 'center',
    pointerEvents: 'none',
    flexDirection: 'column',
    justifyContent: 'center',
    transition: 'opacity 0.3s ease',
    color: theme.palette.primary.contrastText,
    backgroundColor: theme.palette.black.light2,
    '& .MuiIconButton-root': {
        display: 'none'
    },
    'div': {
        margin: 'inherit'
    },
    button: {
        pointerEvents: 'initial',
        color: theme.palette.primary.main,
        backgroundColor: theme.palette.primary.contrastText,
        '&:hover': {
            color: theme.palette.primary.contrastText,
            backgroundColor: theme.palette.athos.custom03
        },
        '&:last-of-type': {
            color: theme.palette.dev.custom03,
            '&:hover': {
                color: theme.palette.primary.contrastText,
                backgroundColor: theme.palette.dev.custom03
            }
        },
    }
});

export const BannerLabel = styled(Typography)({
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

export const VideoIFrame = styled(Box)<
    {
        component: 'iframe',
        src: string;
        width?: string;
        height?: string;
        allow?: string;
        allowFullScreen?: boolean;
    }
>(
    (
        {
            width = '100%',
            height = '100%'
        }
    ) => (
        {
            border: 0,
            width: width,
            borderRadius: '4px',
            objectFit: 'contain',
            height: height,
        }
    )
);
