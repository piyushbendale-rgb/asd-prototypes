import React from 'react';
import { Skeleton as MuiSkeleton } from '@mui/material';
import { SkeletonProps } from '@mui/material/Skeleton/Skeleton';

const Skeleton: React.FC<
    SkeletonProps
> = (
    {
        variant,
        ...props
    }
) => <MuiSkeleton variant={variant} {...props}  data-automationtestid='skeleton'/>;


export default Skeleton;
