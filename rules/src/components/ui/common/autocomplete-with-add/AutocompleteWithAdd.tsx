import React, { KeyboardEvent, useEffect, useState } from 'react';
import Chip from '@/components/ui/common/elements/data-display/Chip';
import TextField from '@/components/ui/common/elements/input/TextField';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { AutocompleteProps, createFilterOptions, FilterOptionsState } from '@mui/material';

const AutocompleteWithAdd: React.FC<
    Omit<AutocompleteProps<{ label: string; id: string | number; }, boolean, boolean, boolean>, 'renderInput'>
    &
    {
        isMultiple: boolean;
        currentValue: string[] | number[];
        options: { label: string; id: string | number }[];
        isNumericField?: boolean;
        placeholder: string;
        addNewValueText: string;
        error?: boolean;
        helperText?: React.ReactNode;
        addNewValueLabel?: string;
        handleChange: (_event: React.SyntheticEvent, _newValue: string | { label: string; id: string | number; } | (string | { label: string; id: string | number; })[] | null) => void;
        handleDeleteChip?: (_option: { label: string; id: string | number; }) => void;
        handleKeyDownSuccess?: (_value: string[] | number[]) => Promise<void>;
    }
> = (
    {
        isMultiple,
        currentValue,
        options,
        isNumericField,
        placeholder,
        addNewValueText,
        error,
        helperText,
        addNewValueLabel,
        handleChange,
        handleDeleteChip,
        handleKeyDownSuccess,
        ...props
    }
) => {
        const filter = createFilterOptions<{ label: string; id: string | number }>();
        const [inputValue, setInputValue] = useState<string | null>(null);

        const isAlreadyIncluded = (value: string) => {
            if (Array.isArray(currentValue) && currentValue.length > 0) {
                if (typeof currentValue[0] === 'number') {
                    const numValue = Number(value);
                    return (currentValue as number[]).includes(numValue);
                } else {
                    return (currentValue as string[]).includes(value);
                }
            }
            return false;
        };

        const normalize = (value: string) => {
            const num = Number(value);

            return !Number.isNaN(num) && value.trim() !== ''
                ? String(num)
                : value.trim().toLowerCase();
        };

        useEffect(() => {
            setInputValue(null);
        }, [currentValue, isMultiple]);

        const getFilteredOptions = (
            options: { label: string; id: string | number; }[],
            params: FilterOptionsState<{ label: string; id: string | number; }>
        ) => {
            const inputValue = params.inputValue.trim();
            const normalizedInput = normalize(inputValue);
            const filtered = filter(options, {
                ...params,
                inputValue: normalizedInput,
            });

            const optionExists = options.some(option =>
                isNumericField
                    ? String(option.id) === normalizedInput
                    : option.label.toLowerCase() === normalizedInput.toLowerCase()
            );

            if (!optionExists) {
                if (isAlreadyIncluded(inputValue) || options.length === 0 || !inputValue?.trim()) {
                    return filtered;
                }

                filtered.push({
                    label: addNewValueLabel ?? `${addNewValueText} - ${inputValue}`,
                    id: inputValue,
                });
            }
            return filtered;
        };

        const handleKeyDown = async (event: KeyboardEvent<Element>) => {
            if (event.key === 'Tab' || event.key === 'Enter') {
                const inputElement = event.target as HTMLInputElement;
                const trimmedValue = inputElement.value.trim();
                if (trimmedValue.length > 0 && !isAlreadyIncluded(trimmedValue)) {
                    event.preventDefault();
                    event.stopPropagation();
                    let operandValue: string[] | number[] = [];
                    if (isMultiple) {
                        operandValue = isNumericField
                            ? ([...currentValue, +trimmedValue].map(v => Number(v)) as number[])
                            : ([...currentValue, trimmedValue].map(v => String(v)) as string[]);
                    } else {
                        operandValue = isNumericField
                            ? [Number(trimmedValue)] as number[]
                            : [trimmedValue] as string[];
                    }
                    handleKeyDownSuccess?.(operandValue);
                    inputElement.blur();
                }
                setInputValue(null);
                return;
            }

            const controlKeys = [
                'Backspace', 'Delete', 'Tab', 'Enter', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'Escape'
            ];

            if (controlKeys.includes(event.key)) return;

            const input = event.target as HTMLInputElement;
            const selectionStart = input.selectionStart ?? input.value.length;
            const selectionEnd = input.selectionEnd ?? input.value.length;
            const nextValue =
                input.value.slice(0, selectionStart) +
                event.key +
                input.value.slice(selectionEnd);

            if (isNumericField) {
                const numberRegex = /^-?\d*(\.\d*)?$/;
                if (!numberRegex.test(nextValue)) {
                    event.preventDefault();
                    return;
                }
            }
        };

        return (
            <Autocomplete
                multiple={isMultiple}
                disableClearable
                size='small'
                getOptionLabel={(option) => String((option as { label: string; id: string | number; }).label)}
                value={isMultiple
                    ? (currentValue as (string | number)[])?.map((v: string | number) => ({
                        label: v.toString(),
                        id: v,
                    })) || null
                    : (currentValue && currentValue.length > 0)
                        ? {
                            label: inputValue !== null ? inputValue : currentValue[0].toString(),
                            id: inputValue !== null ? inputValue : currentValue[0],
                        }
                        : null
                }
                options={options}
                freeSolo
                filterOptions={getFilteredOptions}
                isOptionEqualToValue={(option) => (currentValue as (string | number)[]).find((operandValue: string | number) => operandValue?.toString() === option.id) !== undefined}
                onChange={(e, newValue) => {
                    handleChange(e, newValue);
                    setInputValue(null);
                }}
                onFocus={() => setInputValue('')}
                onBlur={() => setInputValue(null)}
                renderTags={(value: { label: string; id: string | number }[]) => {
                    return value.map((option, index) => (
                        <Chip
                            key={index}
                            label={option.label}
                            onDelete={() => handleDeleteChip?.(option)}
                        />
                    ));
                }}
                onInputChange={(_event, newInputValue) => {
                    setInputValue?.(newInputValue);
                }}
                inputValue={inputValue ?? ''}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        placeholder={placeholder}
                        variant='outlined'
                        fullWidth
                        inputProps={{
                            ...params.inputProps,
                            onKeyDown: (e) => handleKeyDown(e)
                        }}
                        error={error}
                        helperText={helperText}
                    />
                )}
                {...props}
            />
        );
    };

export default AutocompleteWithAdd;
