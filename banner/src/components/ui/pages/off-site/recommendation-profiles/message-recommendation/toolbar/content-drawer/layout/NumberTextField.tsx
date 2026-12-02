import React from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { ErrorMessage, FormikErrors, useFormikContext } from 'formik';
import TextField from '@/components/ui/common/elements/input/TextField';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import { FormControl } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/layout/styles/LayoutEmail.style';

export const NumberTextField: React.FC<
    {
        name: string,
        id: string,
        section?: string,
        value: number | string | null,
        label: string;
        min: number;
        max: number;
        defaultValue: number;
        addEndPx?: boolean
    }
> = (
    {
        name,
        id,
        section,
        value,
        label,
        min,
        max,
        defaultValue,
        addEndPx = false
    }
) => {
        const { errors, touched, setFieldValue, setFieldTouched } = useFormikContext<FormData>();
        const formKey = section ? section + '.' + id : id;

        const error = section
            ? errors.layoutSettings?.[section as keyof FormikErrors<FormData>['layoutSettings']]?.[id as keyof FormData['layoutSettings']]
            : errors.layoutSettings?.[id as keyof FormData['layoutSettings']];
        const touchedField = section
            ? touched.layoutSettings?.[section as keyof FormikErrors<FormData>['layoutSettings']]?.[id as keyof FormData['layoutSettings']]
            : touched.layoutSettings?.[id as keyof FormData['layoutSettings']];

        return (
            <FormControl>
                <label htmlFor='name'>
                    {label}
                </label>
                <TextField
                    id={name}
                    name={name}
                    size='small'
                    value={addEndPx ? (value?.toString() ?? '').replace('px', '') : value}
                    onChange={(event: any) => {
                        setFieldValue('layoutSettings.' + formKey, event.target.value);
                    }}
                    onBlur={async (event: any) => {
                        if (+event.target.value < min || +event.target.value > max) {
                            await setFieldValue('layoutSettings.' + formKey, addEndPx ? defaultValue + 'px' : defaultValue);
                        } else {
                            await setFieldValue('layoutSettings.' + formKey,
                                addEndPx
                                    ? Math.floor(+event.target.value) + 'px'
                                    : Math.floor(+event.target.value));
                        }
                    }}
                    onKeyDown={() => setFieldTouched('layoutSettings.' + formKey)}
                    placeholder={label}
                    fullWidth
                    variant='outlined'
                    error={
                        !!(error && touchedField)
                        || false
                    }
                    type='number'
                    helperText={<ErrorMessage name={'layoutSettings.' + formKey} />}
                    data-automationtestid={'form-profile-label-layoutSettings-' + formKey}
                    InputProps={{
                        endAdornment: addEndPx ? <Box sx={{ mr: '6px' }}><Icons.PixelSize /></Box> : null
                    }}
                />
            </FormControl>
        );

    };
