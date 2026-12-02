import React, { ReactNode } from 'react';
import { Checkbox, InputLabel, MenuItem, MenuProps, OutlinedInput, SelectProps, Select } from '@mui/material';

const MultipleCheckboxSelect: React.FC<
    SelectProps
    & {
        id: string
        label: string
        value: string[]
        names: string[]
        itemHeight?: number
        inputLabelId: string
        selectLabelId: string
        itemPaddingTop?: number,
        renderValue?: (_value: unknown) => ReactNode
    }> = (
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
            renderValue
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
            <>
                <InputLabel id={inputLabelId}>{label}</InputLabel>
                <Select
                    labelId={selectLabelId}
                    id={id}
                    multiple
                    value={value}
                    onChange={onChange}
                    renderValue={renderValue}
                    input={<OutlinedInput label={label} />}
                    MenuProps={menuProps}
                >
                    {names.map(name => (
                        <MenuItem key={name} value={name}>
                            <Checkbox checked={value.indexOf(name) > -1} />
                            {name}
                        </MenuItem>
                    ))}
                </Select >
            </>
        );
    };

export default MultipleCheckboxSelect;
