import React from 'react';
import { ErrorMessage } from 'formik';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Switch from '@/components/ui/common/elements/input/Switch';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { FormControl } from '@/components/ui/pages/visual-promotions/badges/styles/DesignStep.style';

const PropertyTypeSwitch: React.FC<
    {
        fieldName: string,
        label: string,
        value: string,
        handleChange: (_fieldName: string, _value: string) => void,
    }
> = (
    {
        fieldName,
        label,
        value,
        handleChange,
    }
) => {
        return (
            <Box>
                <FormControl sx={{ flexDirection: 'row', gap: '20px' }}>
                    <label htmlFor={fieldName}>
                        {label}
                    </label>
                    <Box>
                        <Switch
                            labelPlacement='top'
                            id='searchKey'
                            defaultChecked={false}
                            checked={value === 'true'}
                            onChange={(e) => handleChange(fieldName, e.target.checked.toString())}
                            data-automationtestid={`form-badge-template-${fieldName}`}
                        />
                    </Box>
                </FormControl>
                <Typography sx={{ minHeight: '20px', fontSize: '12px', color: theme.palette.red.accent2 }}><ErrorMessage name={fieldName} /></Typography>
            </Box>
        );
    };

export default PropertyTypeSwitch;
