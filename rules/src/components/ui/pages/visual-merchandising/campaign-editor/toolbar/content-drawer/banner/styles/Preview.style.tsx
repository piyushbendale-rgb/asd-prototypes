import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import CardMedia from '@/components/ui/common/elements/surface/CardMedia';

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
            borderRadius: '4px',
            objectFit: 'contain',
            height: height,
        }
    )
);

export const ImgBox = styled(CardMedia)({
    width: 'auto',
    maxWidth: '600px',
});

export const Container = styled(Box)({
    width: '100%',
    minHeight: '118px',
    img: {
        margin: '0 auto'
    }
});
