import React from 'react';
import InputAdornment from '@mui/material/InputAdornment';
import Icons from '@/components/ui/common/elements/Icons';
import TextField from '@/components/ui/common/elements/input/TextField';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { SearchBox } from '@/components/ui/pages/visual-promotions/banners/styles/PageContent.style';

// The data table's own search box (data-table/styles muiSearchTextFieldProps), drawn outside the table so it can sit
// on one row with Add New Banner.
const SearchField: React.FC<
    {
        value: string;
        placeholder: string;
        testId?: string;
        onChange: (_value: string) => void;
    }
> = (
    {
        value,
        placeholder,
        testId = 'banner-search',
        onChange
    }
) => (
    <SearchBox>
        <TextField
            fullWidth
            size='small'
            variant='outlined'
            value={value}
            placeholder={placeholder}
            onChange={(event) => onChange(event.target.value)}
            inputProps={{ 'aria-label': placeholder, 'data-automationtestid': testId }}
            InputProps={{
                startAdornment: <InputAdornment position='start'><Icons.Search /></InputAdornment>,
                endAdornment: value
                    ? (
                        <InputAdornment position='end'>
                            <IconButton size='small' aria-label='Clear search' onClick={() => onChange('')}>
                                <Icons.Close />
                            </IconButton>
                        </InputAdornment>
                    )
                    : null,
            }}
        />
    </SearchBox>
);

export default SearchField;
