import React from 'react';
import MuiStepButton, { StepButtonProps } from '@mui/material/StepButton';

const StepButton: React.FC<
    StepButtonProps
> = (
    {
        children,
        ...props
    }
) => <MuiStepButton {...props}>{children}</MuiStepButton>;

export default StepButton;
