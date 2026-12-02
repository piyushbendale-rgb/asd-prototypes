import React from 'react';
import { InputLabel, MenuItem, MenuProps, OutlinedInput, SelectProps, Select } from '@mui/material';
import { FormControl } from '@/components/ui/common/elements/input/Select/styles/MultipleChipSelect.style';

const MultipleSelect: React.FC<
    SelectProps & {
        id: string
        label: string
        value: string[]
        names: string[]
        itemHeight?: number
        inputLabelId: string
        selectLabelId: string
        itemPaddingTop?: number
    }
> = (
    {
        label,
        value,
        onChange,
        names,
        itemHeight = 48,
        itemPaddingTop = 8,
        inputLabelId,
        selectLabelId,
        id,
    }
) => {
        const menuProps: Omit<MenuProps, 'open'> = {
            PaperProps: {
                style: {
                    maxHeight: itemHeight * 4.5 + itemPaddingTop,
                    width: 250,
                },
            },
        };

        return (
            <FormControl>
                <InputLabel id={inputLabelId}>{label}</InputLabel>
                <Select
                    labelId={selectLabelId}
                    id={id}
                    multiple
                    value={value}
                    onChange={onChange}
                    input={<OutlinedInput label={label} />}
                    MenuProps={menuProps}
                >
                    {names.map(name => (
                        <MenuItem key={name} value={name}>
                            {name}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
        );
    };

export default MultipleSelect;
