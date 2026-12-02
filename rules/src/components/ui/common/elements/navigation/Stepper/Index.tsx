import React from 'react';
import { Stepper as MuiStepper, StepperProps } from '@mui/material';

const Stepper: React.FC<
    StepperProps
> = (
    {
        children,
        ...props
    }
) => <MuiStepper {...props}>{children}</MuiStepper>;

export default Stepper;
