import React from 'react';
import { ButtonProps } from '@mui/material';
import { Button } from '@/components/ui/common/marketing-button/styles/Index.style';

const MarketingButton = React.forwardRef<
    HTMLButtonElement,
    ButtonProps &
    {
        target?: string
    }
>
    (
        (
            {
                children,
                ...props
            },
            ref
        ) => {
            return (
                <Button ref={ref} {...props} color='secondary' variant='outlined' data-automationtestid='marketing-button'>
                    {children}
                </Button>
            );
        },
    );

MarketingButton.displayName = 'MarketingButton';

export default MarketingButton;
