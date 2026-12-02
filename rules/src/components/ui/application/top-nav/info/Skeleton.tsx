import React from 'react';
import { Skeleton } from '@mui/material';

const InfoSkeleton: React.FC<
    {
        loading: boolean;
        children: React.ReactNode;
    }
> = (
    {
        loading,
        children
    }
) => {
        if (loading) {
            return <Skeleton variant="rectangular" width="964px" height="415px" />;
        }

        return <>{children}</>;
    };

export default InfoSkeleton;
