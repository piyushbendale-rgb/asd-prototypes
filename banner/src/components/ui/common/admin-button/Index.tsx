import React from 'react';
import { ButtonProps } from '@mui/material';
import { Button } from '@/components/ui/common/admin-button/styles/Index.style';

const AdminButton = React.forwardRef<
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
                <Button ref={ref} {...props} data-automationtestid='uploadbutton'>
                    {children}
                </Button>
            );
        },
    );

AdminButton.displayName = 'AdminButton';

export default AdminButton;
