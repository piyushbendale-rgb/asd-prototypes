import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import CardMedia from '@/components/ui/common/elements/surface/CardMedia';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Title = styled(Typography)({
    fontSize: '14px',
    fontWeight: '500',
    color: theme.palette.primary.main,
});

export const Container = styled(Box)({
    width: '100%',
    height: '100%'
});

export const YoutubeIFrame = styled(Box)<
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
            height: height,
            borderRadius: '4px',
            objectFit: 'contain',
        }
    )
);

export const PreviewBox = styled(Box)({
    width: '100%',
    height: '461px',
    display: 'flex',
    marginTop: '8px',
    fontSize: '14px',
    fontWeight: '500',
    maxWidth: '274px',
    borderRadius: '4px',
    alignItems: 'center',
    position: 'relative',
    justifyContent: 'center',
    color: theme.palette.athos.custom02,
    background: theme.palette.dev.custom05,
    img:{
        width: '100%'
    }
});

export const ImgBox = styled(CardMedia)({
    height: '100%',
    maxWidth: '100%',
    margin: '0 auto',
    width: '100%',
    objectFit: 'contain',
});
