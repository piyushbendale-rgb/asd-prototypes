import React from 'react';
import { Button } from '@/components/ui/common/action-button/styles/Index.style';

const ActionButton: React.FC<
    {
        onClick?: () => void;
        disabled?: boolean;
        textColor?: string;
        children: React.ReactNode;

    }
> = (
    {
        onClick,
        disabled,
        textColor,
        children
    }
) => {
        return (
            <Button
                disableRipple
                onClick={onClick}
                disabled={disabled}
                textColor={textColor}
            >
                {children}
            </Button>
        );
    };

export default ActionButton;
