import React from 'react';
import MuiStepContent from '@mui/material/StepContent';
import { StepContentProps } from '@mui/material/StepContent/StepContent';

const StepContent: React.FC<
    StepContentProps
> = (
    {
        children,
        ...props
    }
) => <MuiStepContent {...props}>{children}</MuiStepContent>;

export default StepContent;
