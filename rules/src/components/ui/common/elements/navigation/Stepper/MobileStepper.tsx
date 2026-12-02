import React from 'react';
import { MobileStepperProps, MobileStepper as MuiMobileStepper } from '@mui/material';

const MobileStepper: React.FC<
    MobileStepperProps
> = (
    {
        ...props

    }
) => <MuiMobileStepper {...props} />;

export default MobileStepper;
