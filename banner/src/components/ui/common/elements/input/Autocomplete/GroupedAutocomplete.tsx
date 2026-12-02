import React from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import TextField from '@/components/ui/common/elements/input/TextField';
import Autocomplete, { AutocompleteProps } from '@mui/material/Autocomplete';

// TODO: Identify need for this otherwise remove or combine with any main autocomplete component
const GroupedAutocomplete: React.FC<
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
        options = [],
        label = 'Choose an option',
        ...props
    }
) => {
        return <Autocomplete popupIcon={<ExpandMoreIcon />} options={options} {...props} renderInput={params => <TextField variant="standard" {...params} label={label} />} />;
    };

export default GroupedAutocomplete;
