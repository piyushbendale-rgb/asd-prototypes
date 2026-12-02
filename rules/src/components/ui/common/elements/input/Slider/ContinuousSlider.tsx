import React from 'react';
import { Slider, SliderProps } from '@mui/material';

const ContinuousSlider: React.FC<
    SliderProps
> = (
    {
        ...props
    }
) => <Slider {...props} />;

export default ContinuousSlider;
