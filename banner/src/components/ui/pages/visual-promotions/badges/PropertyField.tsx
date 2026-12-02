import React from 'react';
import { PropertyType } from '@/components/ui/pages/visual-promotions/badges/constants';
import PropertyTypeColor from '@/components/ui/pages/visual-promotions/badges/PropertyTypeColor';
import PropertyTypeSelect from '@/components/ui/pages/visual-promotions/badges/PropertyTypeSelect';
import PropertyTypeSwitch from '@/components/ui/pages/visual-promotions/badges/PropertyTypeSwitch';
import PropertyTypeTextField from '@/components/ui/pages/visual-promotions/badges/PropertyTypeTextField';

const PropertyField: React.FC<
    {
        fieldName: string,
        label: string,
        placeholder: string,
        value: string,
        type: string,
        error: boolean,
        handleFieldTouched: (_fieldName: string) => void,
        handleChange: (_fieldName: string, _value: string) => void,
        options?: string[]
    }
> = (
    {
        fieldName,
        label,
        placeholder,
        value,
        type,
        error,
        handleFieldTouched,
        handleChange,
        options
    }
) => {
        switch (type.toLowerCase()) {
            case PropertyType.STRING:
            case PropertyType.INTEGER:
            case PropertyType.DECIMAL:
            case PropertyType.URL:
                return (
                    <PropertyTypeTextField
                        fieldName={fieldName}
                        label={label}
                        type={type}
                        placeholder={placeholder}
                        value={value}
                        error={error}
                        handleFieldTouched={handleFieldTouched}
                        handleChange={handleChange}
                    />
                );
            case PropertyType.BOOLEAN:
            case PropertyType.CHECKBOX:
            case PropertyType.TOGGLE:
                return (
                    <PropertyTypeSwitch
                        fieldName={fieldName}
                        label={label}
                        value={value}
                        handleChange={handleChange}
                    />
                );
            case PropertyType.ARRAY:
                return (
                    <PropertyTypeSelect
                        fieldName={fieldName}
                        label={label}
                        placeholder={placeholder}
                        value={value}
                        error={error}
                        handleChange={handleChange}
                        options={options || []}
                    />
                );
            case PropertyType.COLOR:
                return (
                    <PropertyTypeColor
                        fieldName={fieldName}
                        label={label}
                        placeholder={placeholder}
                        value={value}
                        error={error}
                        handleFieldTouched={handleFieldTouched}
                        handleChange={handleChange}
                    />
                );
            default:
                return null;
        }
    };

export default PropertyField;
