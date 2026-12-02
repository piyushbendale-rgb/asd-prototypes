import React from 'react';
import { Box, Input, InputProps, Slider, SliderProps } from '@mui/material';

const SliderWithInput: React.FC<
    {
        sliderProps: SliderProps
        inputProps: InputProps
    }
> = (
    {
        sliderProps,
        inputProps
    }
) => {
        const { value, ...restSliderProps } = sliderProps;

        return (
            <Box display="flex" alignItems="center">
                <Slider value={value} {...restSliderProps} />
                <Input {...inputProps} />
            </Box>
        );
    };

export default SliderWithInput;
