import React from 'react';
import Noimage from '@/assets/images/no-image.png';
import { CardMedia as MuiCardMedia, CardMediaProps } from '@mui/material';

//TODO: Later figure out passing generic props to both child & remove individual props
const CardMedia: React.FC<
    CardMediaProps &
    {
        fallbackSrc?: string;
        alt?: string;
    }
> = (
    {
        fallbackSrc = Noimage.src,
        alt,
        ...props
    }
) => {
        return (
            <MuiCardMedia
                component="img"
                alt={alt}
                {...props}
                onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => e.currentTarget.src = fallbackSrc}
                sx={{ objectFit: 'contain' }}
            />
        );
    };

export default CardMedia;
