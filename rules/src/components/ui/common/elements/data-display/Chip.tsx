import React from 'react';
import MuiChip, { ChipProps } from '@mui/material/Chip';

const Chip: React.FC<
    ChipProps
    &
    {
        href?: string
    }
> = ({ ...props }) => <MuiChip {...props} />;

export default Chip;
