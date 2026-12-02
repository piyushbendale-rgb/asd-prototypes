import React from 'react';
import { Radio as MuiRadio, RadioProps, FormControlLabel } from '@mui/material';

const Radio: React.FC<
    RadioProps &
    {
        label?: string;
    }
> = (
    {
        label,
        ...props
    }
) => {
        if (label) {
            return <FormControlLabel control={<MuiRadio {...props} />} label={label} />;
        }
        return <MuiRadio {...props} />;
    };

export default Radio;
