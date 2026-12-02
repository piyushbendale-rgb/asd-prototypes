import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Header = styled(Box)({
    display: 'flex',
    position: 'absolute',
    justifyContent: 'space-evenly'
});

export const HeaderLabel = styled(Typography)({
    width: '100%',
    display: 'flex',
    justifyContent: 'end',
    span: {
        fontWeight: 700,
        maxWidth: '100%',
        fontSize: '12px',
        minWidth: '27px',
        lineHeight: '20px',
        padding: '0px 5px',
        textAlign: 'center',
        borderRadius: '4px',
        display: 'inline-block',
        color: theme.palette.athos.custom02,
        background: theme.palette.athos.custom08
    }
});

export const HeaderAction = styled(Typography)({
    flexGrow: 1,
    fontWeight: 700,
    fontSize: '12px',
    cursor: 'pointer',
    lineHeight: '20px',
    textAlign: 'center',
    position: 'relative',
    display: 'inline-flex',
    color: theme.palette.primary.contrastText,
    svg: {
        padding: '4px',
        borderRadius: '4px',
        transition: 'borderRadius 0.3s ease',
        background: theme.palette.accent1.main,
    },
    '& .text': {
        opacity: 0,
        borderRadius: '4px',
        padding: '0 8px 0 5px',
        transform: 'translateX(-10px)',
        background: theme.palette.accent1.main,
        transition: 'opacity 0.3s ease, transform 0.3s ease'
    },
    '&:hover': {
        '& .text': {
            opacity: 1,
            transform: 'translateX(0)',
            borderRadius: '0 4px 4px 0'
        },
        '& svg': {
            borderRadius: '4px 0 0 4px'
        },
    },
});

export const ProductContainer = styled(Box)({
    gap: '8px',
    display: 'flex',
    flexWrap: 'wrap',
    flexDirection: 'row'
});

export const Card = styled(Box)({
    width: '338px',
    padding: '16px',
    borderRadius: '4px',
    position: 'relative',
    background: theme.palette.greyColor.contrastText,
});

export const Container = styled(Box)({
    gap: '10px',
    display: 'flex',
    alignSelf: 'stretch'
});

export const MediaContainer = styled(Box)({
    flexShrink: 0,
    width: '120px',
    height: '120px',
    maxWidth: '120px',
    marginTop: '10px',
    borderRadius: '4px',
    background: theme.palette.athos.custom12,
    img: {
        height: '120px'
    }
});

export const ProductImage = styled(Box)({
    width: '100%',
    height: '100%',
    objectFit: 'cover'
});

export const BasicDetailContainer = styled(Box)({
    width: '100%',
    display: 'block'
});

export const HeaderDetail = styled(Box)({
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: '8px',
});

export const Title = styled(Typography, {
    shouldForwardProp: (prop) => prop !== 'lineCount'
})<
    {
        lineCount?: number
    }
>((
    {
        theme,
        lineCount = 1
    }
) => ({
    a: {
        textDecoration: 'none',
        color: theme.palette.athos.custom05,
        '&:hover': {
            textDecoration: 'underline',
        },
        '& > div': {
            fontWeight: 600,
            fontSize: '14px',
            marginTop: '6px',
            lineHeight: '22px',
            overflow: 'hidden',
            display: '-webkit-box',
            textOverflow: 'ellipsis',
            WebkitLineClamp: lineCount,
            WebkitBoxOrient: 'vertical',
            minHeight: `${22 * lineCount}px`,
        }
    }
}));

export const Price = styled(Typography)({
    fontWeight: 600,
    fontSize: '14px',
    display: 'block',
    lineHeight: '28px',
    color: theme.palette.athos.custom05
});

export const MatchLabel = styled(Typography)({
    fontWeight: 400,
    fontSize: '12px',
    lineHeight: '14px',
    marginBottom: '8px',
    color: theme.palette.athos.custom05
});

export const ButtonContainer = styled(Typography)({
    width: '100%',
    display: 'flex',
    marginTop: '10px',
    padding: '10px 0',
    justifyContent: 'center',
    borderTop: `1px solid ${theme.palette.athos.custom08}`,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    button: {
        fontWeight: 500,
        fontSize: '14px',
        padding: '0 16px',
        lineHeight: '20px',
        textAlign: 'center',
        color: theme.palette.athos.custom05,
        border: `1px solid ${theme.palette.athos.custom05}`
    }
});

export const HybridSearchLabel = styled(Typography)({
    display: 'flex',
    alignItems: 'center',
    span: {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0px 5px',
        borderRadius: '4px',
        minHeight: '20px',
        background: 'linear-gradient(135deg, #C37EFF 4.46%, #9655F6 95.54%)',
        svg: {
            path: {
                fill: theme.palette.primary.contrastText,
            }
        }
    }
});
