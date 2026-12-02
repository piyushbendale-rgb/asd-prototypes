import React from 'react';
import { Box } from '@mui/material';
import Typography from '@/components/ui/common/elements/layout/Typography';

const TabPanel: React.FC<
    {
        children?: React.ReactNode;
        index: number;
        value: number;
        isLocked?: boolean;
    }
> = (
    {
        children,
        index,
        value,
        isLocked
    }
) => <Box
    role="tabpanel"
    sx={isLocked
        ? {
            opacity: '0.5',
            pointerEvents: 'none'
        }
        : {}
    }
    hidden={value !== index}
    id={`simple-tabpanel-${index}`}
    aria-labelledby={`simple-tab-${index}`}
>
            {value === index && (
                <Box>
                    <Typography component="div">
                        {children || <></>}
                    </Typography>
                </Box>
            )}
        </Box>;

export default TabPanel;
