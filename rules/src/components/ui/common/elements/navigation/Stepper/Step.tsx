import React from 'react';
import { Step as MuiStep, StepProps } from '@mui/material';

const Step: React.FC<StepProps> = (
    {
        children,
        ...props
    }
) => <MuiStep {...props}>{children}</MuiStep>;


export default Step;
