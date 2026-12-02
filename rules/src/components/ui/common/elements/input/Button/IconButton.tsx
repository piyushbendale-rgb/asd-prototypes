import React from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import { IconButtonProps, IconButton as MuiIconButton, Tooltip, Box } from '@mui/material';

const IconButton = React.forwardRef<
    HTMLButtonElement,
    IconButtonProps
    &
    {
        icon?: string;
        tooltip?: string;
    }
>(
    (
        {
            icon,
            tooltip,
            children,
            ...props
        }, ref

    ) => {
        const IconComponent = icon ? Icons[icon] : null;

        return (
            <Tooltip title={tooltip} placement='top-start'>
                <Box>
                    <MuiIconButton ref={ref} {...props} data-tooltip={tooltip} data-automationtestid='icon-button'>
                        {IconComponent && <IconComponent />}
                        {children || null}
                    </MuiIconButton>
                </Box>
            </Tooltip>
        );
    });

IconButton.displayName = 'IconButton';

export default IconButton;
