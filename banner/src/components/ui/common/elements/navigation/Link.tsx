import React from 'react';
import MuiLink from '@mui/material/Link';
import { LinkProps } from '@mui/material';

const Link: React.FC<
    LinkProps
> = (
    {
        children,
        ...props
    }
) => <MuiLink {...props}>{children}</MuiLink>;

export default Link;
