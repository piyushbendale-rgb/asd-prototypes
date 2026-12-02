import React from 'react';
import { ErrorMessage } from 'formik';
import ColorPicker from '@/components/ui/common/color-picker/Index';
import { FormControl } from '@/components/ui/pages/visual-promotions/badges/styles/DesignStep.style';

const PropertyTypeColor: React.FC<
    {
        fieldName: string,
        label: string,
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
                <ColorPicker
                    name={fieldName}
                    fullWidth
                    size="small"
                    variant="outlined"
                    placeholder={placeholder}
                    value={value ?? ''}
                    onChange={(value) => handleChange(fieldName, value as string)}
                    onKeyDown={() => handleFieldTouched(fieldName)}
                    data-automationtestid={`form-badge-template-${fieldName}`}
                    error={error}
                    helperText={< ErrorMessage name={fieldName} />}
                />
            </FormControl>
        );
    };

export default PropertyTypeColor;
