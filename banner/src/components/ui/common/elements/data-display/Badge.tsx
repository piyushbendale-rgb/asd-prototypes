import React from 'react';
import MuiBadge, { BadgeProps } from '@mui/material/Badge';

const Badge: React.FC<
    BadgeProps
> = (
    {
        children,
        ...props
    }
) => <MuiBadge {...props}>{children}</MuiBadge>;

export default Badge;

