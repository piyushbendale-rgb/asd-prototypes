import React from 'react';
import MuiStepLabel, { StepLabelProps } from '@mui/material/StepLabel';

const StepLabel: React.FC<
    StepLabelProps
> = (
    {
        children,
        ...props
    }
) => <MuiStepLabel {...props}>{children}</MuiStepLabel>;

export default StepLabel;
