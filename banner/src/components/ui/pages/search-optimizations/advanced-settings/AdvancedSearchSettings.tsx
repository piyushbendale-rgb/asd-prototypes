import { useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { FormData } from '@/components/ui/pages/search-optimizations/advanced-settings/AdvancedSettingsForm';
import { keywordOptions, languageOptions } from '@/components/ui/pages/search-optimizations/advanced-settings/constants';
import { FormControl, InputLabel, FieldRow } from '@/components/ui/pages/search-optimizations/advanced-settings/styles/AdvancedSearchSettings.style';

const AdvancedSearchSettings: React.FC<
    {
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'];
        values: FormikValues;
    }
> = (
    {
        errors,
        touched,
        setFieldValue,
        setFieldTouched,
        values
    }
) => {
        const { translations } = useTranslation();
        const languageField = languageOptions.find((option) => option.key === values.language);
        const formattedlanguage = languageField ?
            {
                label: languageField.language ?? '',
                id: languageField.key ?? ''
            } : null;

        return (
            <>
                <FieldRow>
                    <FormControl>
                        <InputLabel>{translations.advancedSettings!.keywordMatchLevelLabel}</InputLabel>
                        <StandardSelect
                            name='keyword'
                            size='small'
                            fullWidth
                            className='display_empty'
                            variant='outlined'
                            value={values.keyword}
                            error={touched.keyword && Boolean(errors?.keyword ?? false)}
                            onChange={(event: any) => {
                                setFieldValue('keyword', event.target.value);
                            }}
                            helperText={<ErrorMessage name={'keyword'} />}
                        >
                            <MenuItem disabled value='' className='empty-placeholder'>
                                {translations.advancedSettings!.formFieldFieldPlaceholder}
                            </MenuItem>
                            {Object.keys(keywordOptions).map(
                                (key: string) => (
                                    <MenuItem
                                        key={key}
                                        value={key}
                                    >
                                        {keywordOptions[key]}
                                    </MenuItem>
                                ),
                            )}
                        </StandardSelect>
                    </FormControl>

                    <FormControl>
                        <InputLabel>{translations.advancedSettings!.languageLabel}</InputLabel>
                        <Autocomplete
                            options={[
                                { label: translations.advancedSettings!.formFieldLanguagePlaceholder, id: '' },
                                ...languageOptions.map((option) => ({
                                    label: option.language,
                                    id: option.key,
                                })),
                            ]}
                            getOptionDisabled={(option) => option.id === ''}
                            value={formattedlanguage}
                            onChange={async (_, value) => {
                                const fieldValue = value as { label: string; id: string | number; };
                                await setFieldValue('language', fieldValue?.id || '');
                                if (!fieldValue) {
                                    setFieldTouched('language', true);
                                }
                            }}
                            isOptionEqualToValue={(option, value) => option.label === value.label && option.id === value.id}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    size='small'
                                    fullWidth
                                    name='language'
                                    variant='outlined'
                                    error={touched.language && Boolean(errors?.language ?? false)}
                                    placeholder={translations.advancedSettings!.formFieldLanguagePlaceholder}
                                    helperText={<ErrorMessage name={'language'} />}
                                />
                            )}
                        />
                    </FormControl>
                </FieldRow>
            </>
        );
    };

export default AdvancedSearchSettings;
