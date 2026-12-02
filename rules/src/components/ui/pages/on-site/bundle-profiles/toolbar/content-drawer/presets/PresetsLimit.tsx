import React from 'react';
import { useTranslation } from '@/store';
import { ErrorMessage, useFormikContext } from 'formik';
import TextField from '@/components/ui/common/elements/input/TextField';
import { FormData } from '@/components/ui/pages/on-site/bundle-profiles/RecommendationForm';
import { FormControl } from '@/components/ui/pages/on-site/bundle-profiles/toolbar/content-drawer/presets/styles/PresetsLimit.style';

const PresetsLimit: React.FC = () => {
    const { values, errors, touched, setFieldTouched, setFieldValue } = useFormikContext<FormData>();
    const { translations } = useTranslation();

    return (
        <FormControl>
            <label htmlFor='limit'>{translations.bundleProfiles!.presetsLimitLabel}</label>
            <TextField
                fullWidth
                size='small'
                id='limit'
                type='number'
                variant='outlined'
                name='limit'
                value={values?.presets?.limit ?? ''}
                onChange={async (event: any) => {
                    const value = event.target.value;
                    await setFieldValue('presets.limit', value === '' ? null : Number(value));
                    setFieldTouched('presets.limit', true, false);
                }}
                onBlur={async (event: any) => {
                    const value = event.target.value;
                    if (value === '') {
                        await setFieldValue('presets.limit', 3);
                        setFieldTouched('presets.limit', true, false);
                    }
                }}
                onKeyDown={() => setFieldTouched('presets.limit', true, false)}
                placeholder={translations.bundleProfiles!.presetsLimitPlaceholder}
                error={!!((errors as any).presets?.limit && (touched as any).presets?.limit) || false}
                helperText={<ErrorMessage name='presets.limit' />}
                data-automationtestid='form-profile-label-textfield'
            />
        </FormControl>
    );
};

export default PresetsLimit;
