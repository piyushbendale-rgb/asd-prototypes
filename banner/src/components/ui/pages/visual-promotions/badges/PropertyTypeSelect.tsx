import React from 'react';
import { ErrorMessage } from 'formik';
import theme from '@/components/theme';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { FormControl } from '@/components/ui/pages/visual-promotions/badges/styles/DesignStep.style';

const PropertyTypeSelect: React.FC<
    {
        fieldName: string,
        label: string,
        placeholder: string,
        value: string,
        error: boolean,
        handleChange: (_fieldName: string, _value: string) => void,
        options: string[]
    }
> = (
    {
        fieldName,
        options,
        label,
        placeholder,
        value,
        error,
        handleChange,
    }
) => {
        return (
            <FormControl>
                <label htmlFor={fieldName} >
                    {label}
                </label>
                <StandardSelect
                    displayEmpty
                    name={fieldName}
                    fullWidth
                    size="small"
                    variant="outlined"
                    renderValue={() => {
                        if (!value) {
                            return <Typography sx={{ fontSize: '14px', color: theme.palette.greyColor.main }}>
                                {placeholder}
                            </Typography>;
                        }

                        return value;
                    }}
                    value={value}
                    error={error}
                    onChange={(event: any) => handleChange(fieldName, event.target.value)}
                    helperText={<ErrorMessage name={fieldName} />}
                    data-automationtestid={`form-badge-${fieldName}-dropdown`}
                >
                    {options?.map((value: string) => (
                        <MenuItem
                            key={value}
                            value={value}
                        >
                            {value}
                        </MenuItem>
                    ),
                    )}
                </StandardSelect>
            </FormControl>
        );
    };

export default PropertyTypeSelect;
