import React from 'react';
import { Rating as MuiRating, RatingProps } from '@mui/material';
// TODO: Not Present in component library figma

const Rating: React.FC<
    RatingProps
> = (
    {
        ...props
    }
) => <MuiRating {...props} />;

export default Rating;
