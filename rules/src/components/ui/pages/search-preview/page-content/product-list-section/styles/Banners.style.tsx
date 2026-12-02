import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const Dialog = styled(CommonDialog)({
    '& .MuiDialog-paper': {
        borderRadius: '0px',
        ':not(.MuiDialog-paperFullScreen)': {
            margin: '10px',
            width: 'auto',
            height: 'auto',
            maxWidth: '100%',
            minWidth: '400px',
            overflowX: 'hidden',
            maxHeight: 'calc(100% - 10px)'
        }
    },
    '& .MuiDialogTitle-root': {
        width: '100%',
        display: 'flex',
        fontSize: '20px',
        fontWeight: '600',
        lineHeight: '32px',
        padding: '14px 24px',
        alignItems: 'flex-start',
        color: theme.palette.primary.main,
        borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    },
    button: {
        top: '16px !important'
    },
    '&&& .MuiDialogContent-root': {
        display: 'flex',
        marginTop: '24px',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '0 24px 20px 24px',
        img: {
            maxWidth: '100%',
            width: 'max-content !important'
        },
        '& > div:nth-of-type(1)': {
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            flexDirection: 'column',
            justifyContent: 'center',
        },
    }
});

export const Banner = styled(Box)({
    display: 'flex',
    cursor: 'pointer',
    minHeight: '400px',
    borderRadius: '4px',
    overflow: 'hidden',
    alignItems: 'center',
    marginBottom: '10px',
    position: 'relative',
    justifyContent: 'center',
    background: theme.palette.primary.contrastText,
    border: `1px solid ${theme.palette.greyColor.light3}`,
    img: {
        width: '100%',
    },
    '&:hover': {
        border: `1px solid ${theme.palette.primary.main}`,
        'div[data-name="overlay-banner"]': {
            display: 'flex'
        }
    }
});

export const Container = styled(Box)({
    width: '124px',
    flexShrink: 0,
    display: 'block'
});

export const CommonContainer = styled(Box)({
    width: '100%',
    '& > div': {
        display: 'flex',
        minHeight: '150px',
        borderRadius: '4px',
        overflow: 'hidden',
        position: 'relative',
        alignItems: 'center',
        marginBottom: '10px',
        justifyContent: 'center',
        background: theme.palette.primary.contrastText,
        border: `1px solid ${theme.palette.greyColor.light3}`,
        '&:hover': {
            border: `1px solid ${theme.palette.primary.main}`,
            'div[data-name="overlay-banner"]': {
                display: 'flex'
            }
        },
        '& > div': {
            width: '100%'
        }
    },
    img: {
        maxHeight: '296px',
        width: 'auto !important',
    }
});


export const InlineBanner = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'isAdvanced',
    }
)<
    {
        isAdvanced: boolean,
    }
>((
    {
        isAdvanced,
    }
) => (
    {
        width: '100%',
        height: 'auto',
        display: 'flex',
        marginTop: '5px',
        cursor: 'pointer',
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '4px',
        img: {
            margin: '0 auto',
            objectFit: 'contain',
            height: isAdvanced ? '100%' : '166px',
        },
        iframe: {
            width: '100%',
            height: '100%',
        },
        '&:hover': {
            'div[data-name="overlay-banner"]': {
                display: 'flex'
            }
        }
    }
));

export const Overlay = styled(Box)({
    top: 0,
    left: 0,
    gap: '10px',
    width: '100%',
    height: '100%',
    display: 'none',
    fontSize: '10px',
    textAlign: 'center',
    position: 'absolute',
    alignItems: 'center',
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
        fontSize: '12px',
        pointerEvents: 'initial',
        color: theme.palette.primary.main,
        backgroundColor: theme.palette.primary.contrastText,
        '&:hover': {
            color: theme.palette.primary.contrastText,
            backgroundColor: theme.palette.athos.custom03
        },
    }
});
