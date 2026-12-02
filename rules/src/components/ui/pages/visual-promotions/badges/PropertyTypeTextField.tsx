import React from 'react';
import { ErrorMessage } from 'formik';
import TextField from '@/components/ui/common/elements/input/TextField';
import { PropertyType } from '@/components/ui/pages/visual-promotions/badges/constants';
import { FormControl } from '@/components/ui/pages/visual-promotions/badges/styles/DesignStep.style';

const getInputStep = (type: string) => {
    switch (type) {
        case PropertyType.INTEGER: return '1';
        case PropertyType.DECIMAL: return '0.01';
        default: return '';
    }
};

const PropertyTypeTextField: React.FC<
    {
        fieldName: string,
        label: string,
        type: string,
        placeholder: string,
        value: string,
        error: boolean,
        handleFieldTouched: (_fieldName: string) => void,
        handleChange: (_fieldName: string, _value: string) => void,
    }
> = (
    {
        fieldName,
        label,
        type,
        placeholder,
        value,
        error,
        handleFieldTouched,
        handleChange,
    }
) => {
        return (
            <FormControl>
                <label htmlFor={fieldName} >
                    {label}
                </label>
                <TextField
                    id={fieldName}
                    name={fieldName}
                    size="small"
                    autoComplete="off"
                    type={[PropertyType.DECIMAL, PropertyType.INTEGER].includes(type) ? 'number' : 'text'}
                    inputProps={{
                        step: getInputStep(type)
                    }}
                    value={value ?? ''}
                    onChange={(event: any) => handleChange(fieldName, event.target.value)}
                    onKeyDown={() => handleFieldTouched(fieldName)}
                    placeholder={placeholder}
                    fullWidth
                    variant="outlined"
                    error={error}
                    helperText={<ErrorMessage name={fieldName} />}
                    data-automationtestid={`form-badge-template-${fieldName}`}
                />
            </FormControl>
        );
    };

export default PropertyTypeTextField;
