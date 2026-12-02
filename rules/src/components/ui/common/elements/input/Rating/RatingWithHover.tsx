import React, { useState } from 'react';
import { Box, Rating, RatingProps } from '@mui/material';
// TODO: Not Present in component library figma

const RatingWithHover: React.FC<
    RatingProps
    & {
        value: number
        labels: { [index: string]: string }
        getLabelText: (_value: number) => string
    }
> = (
    {
        getLabelText,
        ...props
    }
) => {
        const [hover, setHover] = useState(-1);
        const { value, labels } = props;
        return (
            <Box>
                <Rating
                    {...props}
                    getLabelText={getLabelText}
                    onChangeActive={(event, newHover) => {
                        setHover(newHover);
                    }}
                />
                {value !== null && <Box sx={{ ml: 2 }}>{labels[hover !== -1 ? hover : value]}</Box>}
            </Box>
        );
    };

export default RatingWithHover;
