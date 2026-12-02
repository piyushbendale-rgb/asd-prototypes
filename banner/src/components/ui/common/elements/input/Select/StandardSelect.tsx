import React from 'react';
import { FormControl, FormHelperText, InputLabel, SelectProps, Select } from '@mui/material';
import { Loader } from '@/components/ui/common/elements/input/Select/styles/StandardSelect.style';
import CircularProgress from '@/components/ui/common/elements/feedback/Progress/CircularProgress';

const StandardSelect: React.FC<
    SelectProps
    & {
        helperText?: string | React.ReactNode,
        isLoading?: boolean
    }> = (
        {
            label,
            fullWidth,
            children,
            id,
            labelId,
            helperText,
            isLoading,
            ...props
        }
    ) => {
        return (
            <>
                <FormControl
                    fullWidth={fullWidth}
                    data-automationtestid='form-select'
                    sx={isLoading ? { opacity: 0.5 } : {}}
                >
                    <InputLabel id={labelId}>{label}</InputLabel>
                    <Select id={id} labelId={labelId} {...props}>
                        {children}
                    </Select>
                    {helperText && <FormHelperText>{helperText}</FormHelperText>}
                </FormControl>
                {isLoading && <Loader sx={{ position: 'absolute !important' }}><CircularProgress /></Loader>}
            </>
        );
    };

export default StandardSelect;
