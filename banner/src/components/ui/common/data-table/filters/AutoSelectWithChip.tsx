import isEqual from 'lodash/isEqual';
import debounce from 'lodash/debounce';
import React, { useMemo } from 'react';
import { MRT_Column, MRT_RowData } from 'material-react-table';
import TextField from '@/components/ui/common/elements/input/TextField';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
/**
 * AutoSelectWithChip is a reusable Material React Table filter component that:
 * - Displays a multi-select dropdown with checkboxes using a custom Autocomplete
 * - Maps the string[] filter values used internally by MRT into objects {label, id}
 * - Handles mapping and rendering of dropdown options
 * - Debounces filter updates to avoid performance issues on rapid interaction
 * - Keeps selected and available options in sync with MRT column state
 *
 * NOTE: This component makes extensive use of `useMemo` to prevent unnecessary recalculations,
 * especially since `filterOptions` and `selectedValue` may not change frequently, but the component re-renders often.
 */

const AutoSelectWithChip = <T extends MRT_RowData>(
    {
        column,
        placeholder,
        onChange,
        enableChips = false,
    }:
        {
            column: MRT_Column<T>;
            placeholder: string;
            onChange: (_value: (string | number)[]) => void;
            enableChips?: boolean;
        }
) => {
    // Read the current filter values (stored as string[] in MRT)
    const selectedValue = column.getFilterValue() as string[];

    /**
    * Memoize the filter options provided by the column definition.
    * This avoids recalculating when `column` doesn't change.
    * Used to render dropdown options and map selected values.
    */
    const filterOptions = useMemo(() => column?.columnDef?.filterSelectOptions ?? [], [column]) as { label: string; value: string }[];

    /**
     * Convert the string[] selected filter values to the {label, id}[] format
     * needed by the Autocomplete value prop.
     * 
     * Memoization prevents repeated recalculations unless input actually changes.
     */
    const mappedValue = useMemo(() => {
        if (!selectedValue || !filterOptions?.length) return [];

        return selectedValue.map(val => ({
            label: filterOptions.find(option => option.value === val)?.label ?? '',
            id: val,
        }));
    }, [selectedValue, filterOptions]);

    /**
       * Convert the column's filter options to Autocomplete-compatible format
       * ({label, id}) — used as the full list of options in the dropdown.
       */
    const mappedOptions = useMemo(
        () =>
            filterOptions.map((option) => ({
                label: option.label,
                id: option.value,
            })),
        [filterOptions]
    );

    /**
       * Debounced version of `onChange` to delay setting the filter state,
       * avoiding excessive updates when the user quickly changes selections.
       * 
       * Only recreated when `onChange` function reference changes.
       * Also addresses infinite re-render loops
       */
    const debouncedSetFilter = useMemo(
        () =>
            debounce((nextIds: (string | number)[]) => {
                onChange(nextIds);
            }, 100),
        [onChange]
    );

    /**
       * Called when user selects/deselects values from the dropdown.
       * Converts selected objects into id array and triggers debounced filter update.
       * Uses `isEqual` to avoid setting state if nothing changed.
       */
    const onValueChange = (values: { label: string; id: string | number }[]) => {
        const nextIds = values.map((v) => v.id);
        const current = column.getFilterValue() as (string | number)[] || [];

        if (!isEqual(current, nextIds)) {
            debouncedSetFilter(nextIds);
        }
    };

    return (
        <Autocomplete
            multiple
            open
            size="small"
            disableListWrap
            disableCloseOnSelect
            options={mappedOptions}
            value={mappedValue}
            forcePopupIcon={false}
            isOptionEqualToValue={(option, value) => option.label === value.label}
            onChange={(_event, newValue) => {
                const fieldValue = newValue as { label: string; id: string | number }[];
                onValueChange(fieldValue);
            }}
            {...(!enableChips && {
                renderTags: () => null,
            })}
            renderOption={(props, option, { selected }) => {
                const { key, ...optionProps } = props;
                return (
                    <li key={key} {...optionProps}>
                        <Checkbox checked={selected} />
                        {option.label}
                    </li>
                );
            }}
            sx={{ minWidth: 300 }}
            renderInput={(params) => (
                <TextField {...params} variant="outlined" placeholder={placeholder} />
            )}
        />
    );
};

export default AutoSelectWithChip;
