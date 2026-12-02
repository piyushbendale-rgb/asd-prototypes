import React from 'react';
import { Typography as MuiTypography } from '@mui/material';
import { TypographyProps } from '@mui/material/Typography/Typography';

const Typography = React.forwardRef<
    HTMLSpanElement,
    TypographyProps
>(
    (
        {
            children,
            ...props
        },
        ref
    ) => (
        <MuiTypography {...props} ref={ref}>
            {children}
        </MuiTypography>
    )
);

Typography.displayName = 'Typography';

export default Typography;
