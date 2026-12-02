import React from 'react';
import { useTranslation } from '@/store';
import { ErrorMessage, useFormikContext } from 'formik';
import TextField from '@/components/ui/common/elements/input/TextField';
import { FormData } from '@/components/ui/pages/on-site/recommendation-profiles/RecommendationForm';
import { FormControl } from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/presets/styles/PresetsLimit.style';

const PresetsLimit: React.FC = () => {
    const { values, errors, touched, setFieldTouched, setFieldValue } = useFormikContext<FormData>();
    const { translations } = useTranslation();

    return (
        <FormControl>
            <label htmlFor='limit'>{translations.recommendationProfiles!.presetsLimitLabel}</label>
            <TextField
                fullWidth
                size='small'
                id='limit'
                variant='outlined'
                name='limit'
                type='number'
                value={values?.presets?.limit ?? ''}
                onChange={async (event: any) => {
                    const value = event.target.value;
                    await setFieldValue('presets.limit', value === '' ? null : Number(value));
                    setFieldTouched('presets.limit', true, false);
                }}
                onKeyDown={() => setFieldTouched('presets.limit', true, false)}
                placeholder={translations.recommendationProfiles!.presetsLimitPlaceholder}
                error={!!((errors as any).presets?.limit && (touched as any).presets?.limit) || false}
                helperText={<ErrorMessage name='presets.limit' />}
                data-automationtestid='form-profile-label-textfield'
            />
        </FormControl>
    );
};

export default PresetsLimit;
