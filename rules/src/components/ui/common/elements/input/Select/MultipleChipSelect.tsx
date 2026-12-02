import React from 'react';
import { Chip, InputLabel, MenuItem, MenuProps, OutlinedInput, SelectProps, Select } from '@mui/material';
import { ChipBox, FormControl } from '@/components/ui/common/elements/input/Select/styles/MultipleChipSelect.style';


const MultipleChipSelect: React.FC<
    SelectProps
    & {
        id: string
        label?: string
        value: any[]
        options: string[]
        itemHeight?: number
        inputLabelId: string
        selectLabelId: string
        itemPaddingTop?: number
    }> = ({
        label,
        value,
        onChange,
        options,
        itemHeight = 48,
        itemPaddingTop = 8,
        inputLabelId,
        selectLabelId,
        id,
    }) => {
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
                    renderValue={(value: unknown) => {
                        const selected = Array.isArray(value) ? value : [value as string];
                        return (
                            <ChipBox>
                                {selected.map((value) => (
                                    <Chip key={value} label={value} />
                                ))}
                            </ChipBox>
                        );
                    }}
                >
                    {options.map(name => (
                        <MenuItem key={name} value={name}>
                            {name}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
        );
    };


export default MultipleChipSelect;
