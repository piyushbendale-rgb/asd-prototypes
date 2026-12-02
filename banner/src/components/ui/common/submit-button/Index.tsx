import React from 'react';
import { ButtonProps } from '@mui/material';
import { Button } from '@/components/ui/common/submit-button/styles/Index.style';
import CircularProgress from '@/components/ui/common/elements/feedback/Progress/CircularProgress';

const SubmitButton = React.forwardRef<
    HTMLButtonElement,
    ButtonProps &
    {
        target?: string
        isSaving: boolean
    }
>
    (
        (
            {
                children,
                isSaving,
                ...props

            },
            ref
        ) => {
            return (
                <Button
                    ref={ref}
                    {...props}
                    variant='contained'
                    {...(isSaving ? { isSaving, disabled: true } : {})}
                    startIcon={
                        isSaving && (
                            <CircularProgress
                                size={20}
                            />
                        )
                    }
                    type="submit">
                    {children}
                </Button>
            );
        },
    );

SubmitButton.displayName = 'SubmitButton';

export default SubmitButton;
