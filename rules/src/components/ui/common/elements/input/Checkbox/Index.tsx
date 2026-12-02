import React from 'react';
import { CheckboxProps } from '@mui/material';
import CircularProgress from '@/components/ui/common/elements/feedback/Progress/CircularProgress';
import { StyledCheckbox } from '@/components/ui/common/elements/input/Checkbox/styles/index.style';

const Checkbox: React.FC<
    CheckboxProps &
    {
        className?: string,
        isLoading?: boolean,
        error?: boolean,
        isEditing?: boolean
    }
> = (
    {
        className,
        isLoading,
        error,
        isEditing,
        ...props
    }
) =>
        <>
            {isLoading
                ? <CircularProgress
                    size='18px'
                    sx={{ color: '#008DD4' }} //TODO: Color not in palette
                />
                : <StyledCheckbox
                    error={error}
                    isEditing={isEditing}
                    className={className}
                    {...props}
                />
            }
        </>;

export default Checkbox;
