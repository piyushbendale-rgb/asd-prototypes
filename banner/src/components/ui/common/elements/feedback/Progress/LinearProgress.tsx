import React from 'react';
import { ProgressBox } from '@/components/ui/common/elements/feedback/Progress/styles/Index.style';
import { LinearProgress as MuiLinearProgress, LinearProgressProps, Box, Typography } from '@mui/material';

const LinearProgress: React.FC<
    LinearProgressProps & {
        label?: string,
        value?: number
    }> = (
        {
            label,
            value,
            ...props
        }
    ) => {
        if (label || value) {
            return (
                <ProgressBox>
                    <MuiLinearProgress {...props} />
                    <Box>
                        <Typography variant="caption" component="div" color="text.secondary">
                            {label ?? `${Math.round(value as number)}%`}
                        </Typography>
                    </Box>
                </ProgressBox>
            );
        }
        return (
            <MuiLinearProgress
                {...props}
            />
        );
    };

export default LinearProgress;
