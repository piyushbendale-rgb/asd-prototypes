import { ChangeEvent } from 'react';
import theme from '@/components/theme';
import { useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { FormData } from '@/components/ui/pages/search-optimizations/advanced-settings/AdvancedSettingsForm';
import { FormControl, SubSection, FieldBox, FieldBoxLabel, InputLabel, DividerLine } from '@/components/ui/pages/search-optimizations/advanced-settings/styles/OtherSettings.style';

const OtherSettings: React.FC<
    {
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        handleChange: (_event: ChangeEvent<HTMLInputElement>) => void;
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'];
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
        values: FormikValues;
        initialValues: FormikValues;
    }
> = (
    {
        errors,
        touched,
        handleChange,
        setFieldTouched,
        setFieldValue,
        values,
        initialValues
    }
) => {
        const { translations } = useTranslation();

        return (
            <>
                <SubSection shadow={true} checked={values.searchKey}>
                    <FieldBox>
                        <Checkbox
                            id='searchKey'
                            checked={values.searchKey}
                            onChange={(event: ChangeEvent<HTMLInputElement>) => {
                                setFieldValue('threshold', initialValues.threshold);
                                handleChange(event);
                            }}
                        />
                        <FieldBoxLabel>{translations.advancedSettings!.expandedSearchSectionLabel}</FieldBoxLabel>
                    </FieldBox>
                    <SubSection>
                        <InputLabel>{translations.advancedSettings!.thresholdLabel}</InputLabel>
                        <FormControl sx={{ width: '387px' }}>
                            <TextField
                                sx={{ background: theme.palette.primary.contrastText }}
                                size="small"
                                id="threshold"
                                name="threshold"
                                value={values.threshold}
                                onChange={handleChange}
                                onKeyDown={() => setFieldTouched('threshold')}
                                placeholder={'0'}
                                fullWidth
                                variant="outlined"
                                disabled={values.searchKey === false}
                                error={
                                    (errors.threshold && touched.threshold) ||
                                    false
                                }
                                helperText={<ErrorMessage name="threshold" />}
                                data-automationtestid={`threshold-form-textfield-${values.searchKey
                                    ? translations.advancedSettings!.enabledLabel
                                    : translations.advancedSettings!.disabledLabel}`}
                            />
                        </FormControl>
                    </SubSection>
                </SubSection>
                <DividerLine />
                <SubSection
                    shadow={true}
                    checked={values.emptyRequestProtection}
                >
                    <FieldBox>
                        <Checkbox
                            id='emptyRequestProtection'
                            checked={values.emptyRequestProtection}
                            onChange={handleChange}
                        />
                        <FieldBoxLabel>{translations.advancedSettings!.emptyRequestProtectionSectionLabel}</FieldBoxLabel>
                    </FieldBox>
                </SubSection>
                <DividerLine />
                <SubSection
                    shadow={true}
                    checked={values.enableIntellisuggest}
                >
                    <FieldBox>
                        <Checkbox
                            id='enableIntellisuggest'
                            checked={values.enableIntellisuggest}
                            onChange={handleChange}
                        />
                        <FieldBoxLabel>{translations.advancedSettings!.enableIntelisuggestElevationsSectionLabel}</FieldBoxLabel>
                    </FieldBox>
                </SubSection>
                <DividerLine />
                <SubSection shadow={true}
                    checked={values.enableSpellCorrection}>
                    <FieldBox>
                        <Checkbox
                            id='enableSpellCorrection'
                            checked={values.enableSpellCorrection}
                            onChange={handleChange}
                        />
                        <FieldBoxLabel>{translations.advancedSettings!.enableSpellCorrectionSectionLabel}</FieldBoxLabel>
                    </FieldBox>
                </SubSection>
                {values.enableSpellCorrection
                    && <>
                        <DividerLine />
                        <SubSection shadow={true}
                            checked={values.enableSpellCorrectionSKU}>
                            <FieldBox>
                                <Checkbox
                                    id='enableSpellCorrectionSKU'
                                    checked={values.enableSpellCorrectionSKU}
                                    onChange={handleChange}
                                />
                                <FieldBoxLabel>{translations.advancedSettings!.enableSpellCorrectionSectionSKULabel}</FieldBoxLabel>
                            </FieldBox>
                        </SubSection>
                    </>}
            </>
        );
    };

export default OtherSettings;
