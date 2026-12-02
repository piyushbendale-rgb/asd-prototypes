import React, { ChangeEvent } from 'react';
import { InputAdornment } from '@mui/material';
import Icons from '@/components/ui/common/elements/Icons';
import TextField from '@/components/ui/common/elements/input/TextField';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';

const ProductSearchBar: React.FC<
    {
        searchValue: string;
        translation: string;
        handleOnSearchChange: (_search: string) => void;
        isLocked?: boolean
    }
> = (
    {
        searchValue,
        translation,
        handleOnSearchChange,
        isLocked
    }
) => {

        return (
            <TextField
                variant='outlined'
                fullWidth
                size='small'
                disabled={isLocked}
                placeholder={translation}
                value={searchValue}
                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                    handleOnSearchChange(event.target.value);
                }}
                InputProps={{
                    startAdornment:
                        <InputAdornment
                            sx={{ mx: '10px' }}
                            position="start"
                        >
                            <Icons.SearchOutlined />
                        </InputAdornment>,
                    endAdornment:
                        <InputAdornment
                            sx={{ mx: '10px' }}
                            position="end">
                            <IconButton
                                aria-label="clear text"
                                icon='Clear'
                                edge="end"
                                tabIndex={isLocked ? -1 : 0}
                                onClick={() => {
                                    handleOnSearchChange('');
                                }}
                            />
                        </InputAdornment>
                }}
            />
        );
    };

export default ProductSearchBar;
