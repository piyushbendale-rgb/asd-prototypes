import React from 'react';
import { ProgressBox } from '@/components/ui/common/elements/feedback/Progress/styles/Index.style';
import { CircularProgress as MuiCircularProgress, CircularProgressProps, Typography, Box } from '@mui/material';

const CircularProgress: React.FC<
    CircularProgressProps &
    {
        label?: string,
        value?: number
    }
> = (
    {
        label,
        value,
        ...props
    }
) => {
        if (label || value) {
            return (
                <ProgressBox>
                    <MuiCircularProgress {...props} />
                    <Box>
                        <Typography variant="caption" component="div" color="text.secondary">
                            {label ?? `${Math.round(value as number)}%`}
                        </Typography>
                    </Box>
                </ProgressBox>
            );
        }

        return (
            <MuiCircularProgress
                {...props}
            />
        );
    };

export default CircularProgress;
