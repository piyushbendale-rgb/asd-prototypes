import React from 'react';
import MUiSwitch from '@mui/material/Switch';
import { SwitchProps, FormControlLabelProps, Box } from '@mui/material';
import CircularProgress from '@/components/ui/common/elements/feedback/Progress/CircularProgress';
import { FormControlLabel, ProgressBox } from '@/components/ui/common/elements/input/styles/Switch.style';

const Switch: React.FC<
    SwitchProps & {
        label?: string
        isLoading?: boolean
        labelPlacement?: FormControlLabelProps['labelPlacement']
    }
> = (
    {
        label,
        isLoading,
        labelPlacement = 'start',
        ...props
    }
) => {
        if (isLoading) {
            return (
                //TODO: we need to fix this minWidth when we encounter switch with longer text.
                <Box sx={{ minWidth: 116 }}>
                    <ProgressBox>
                        <CircularProgress
                            size="12px"
                            color="inherit"
                        />
                    </ProgressBox>
                </Box>
            );
        }
        if (label) {
            return (
                <FormControlLabel
                    labelPlacement={labelPlacement}
                    control={<MUiSwitch {...props} />}
                    label={label}
                    data-automationtestid='switch'
                />
            );
        }

        return <MUiSwitch {...props} />;
    };

export default Switch;
