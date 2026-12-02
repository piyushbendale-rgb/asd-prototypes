import React, { useMemo } from 'react';
import debounce from 'lodash/debounce';
import { useFormikContext } from 'formik';
import { useTranslation, useAppDispatch } from '@/store';
import InputAdornment from '@mui/material/InputAdornment';
import Icons from '@/components/ui/common/elements/Icons';
import TextField from '@/components/ui/common/elements/input/TextField';
import { setCustomDynamicSearchValueAction } from '@/store/site-recommendation-editor/action';
import { FormData } from '@/components/ui/pages/on-site/recommendation-profiles/RecommendationForm';
import { getProductListAction, getRecommendedProductsAction, setPreviewSearchTermAction } from '@/store/site-recommendation-products/action';
import { FormControl } from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/presets/styles/PresetsSearchTerm.style';

const PresetsSearchTerm: React.FC = () => {
    const { values, setFieldTouched, setFieldValue } = useFormikContext<FormData>();
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();

    const refreshPreview = useMemo(
        () =>
            debounce((formValues: FormData) => {
                if (formValues.customType === 'dynamic') {
                    appDispatch(getProductListAction(true, {
                        q: formValues.presets?.searchTerm ?? '',
                        filter: formValues.filter || {},
                        boost: formValues.boost || {},
                    }));
                } else {
                    appDispatch(getRecommendedProductsAction(formValues, 'preset-search-term'));
                }
                appDispatch(setPreviewSearchTermAction(formValues.presets?.searchTerm ?? ''));
            }, 400),
        [appDispatch]
    );

    return (
        <FormControl>
            <label htmlFor='presets.searchTerm'>{translations.recommendationProfiles!.presetsSearchTermLabel}</label>
            <TextField
                fullWidth
                size='small'
                id='presets.searchTerm'
                variant='outlined'
                name='presets.searchTerm'
                value={values?.presets?.searchTerm ?? ''}
                onChange={(event: any) => {
                    const value = event.target.value;
                    setFieldValue('presets.searchTerm', value === '' ? null : value);
                    setFieldTouched('presets.searchTerm', true, false);
                    appDispatch(setCustomDynamicSearchValueAction(value));
                    refreshPreview({ ...values, presets: { ...values.presets, searchTerm: value === '' ? null : value } as NonNullable<FormData['presets']> });
                }}
                InputProps={{
                    endAdornment: (
                        <InputAdornment position="end" sx={{ mr: 1, cursor: 'pointer' }} onClick={() => {
                            appDispatch(setCustomDynamicSearchValueAction(values.presets?.searchTerm ?? ''));
                            refreshPreview({ ...values, presets: { ...values.presets, searchTerm: values.presets?.searchTerm ?? '' } as NonNullable<FormData['presets']> });
                        }}>
                            <Icons.Search fontSize="small" />
                        </InputAdornment>
                    ),
                }}
                placeholder={translations.recommendationProfiles!.presetsSearchTermPlaceholder}
            />
        </FormControl>
    );
};

export default PresetsSearchTerm;
