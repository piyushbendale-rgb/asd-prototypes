import React from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import TextField from '@/components/ui/common/elements/input/TextField';
import Autocomplete, { AutocompleteProps } from '@mui/material/Autocomplete';
import CircularProgress from '@/components/ui/common/elements/feedback/Progress/CircularProgress';

// TODO: Identify need for this otherwise remove or combine with any main autocomplete component
const AsynchronousAutocomplete: React.FC<
    AutocompleteProps<
        string,
        boolean,
        boolean,
        boolean
    >
    &
    {
        label: string,
        options: []
    }
> = (
    {
        options,
        label,
        loading,
        ...props
    }
) => {
        return (
            <Autocomplete
                {...props}
                popupIcon={<ExpandMoreIcon />}
                options={options}
                renderInput={params => (
                    <TextField variant="standard"
                        {...params}
                        label={label}
                        InputProps={{
                            ...params.InputProps,
                            endAdornment: (
                                <React.Fragment>
                                    {loading ? <CircularProgress color="inherit" size={20} /> : null}
                                    {params.InputProps.endAdornment}
                                </React.Fragment>
                            ),
                        }}
                    />
                )}
            />
        );
    };

export default AsynchronousAutocomplete;
