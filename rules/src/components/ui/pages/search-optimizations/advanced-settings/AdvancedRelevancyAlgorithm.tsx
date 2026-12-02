import { ChangeEvent } from 'react';
import { useTranslation } from '@/store';
import theme from '@/components/theme';
import TextField from '@/components/ui/common/elements/input/TextField';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { FormData } from '@/components/ui/pages/search-optimizations/advanced-settings/AdvancedSettingsForm';
import { FormControl, Section, SubSection, TitleBox, Title, FieldBox, FieldBoxLabel, DividerLine, InputLabel } from '@/components/ui/pages/search-optimizations/advanced-settings/styles/AdvancedRelevancyAlgorithm.style';

const AdvancedRelevancyAlgorithm: React.FC<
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
            <Section>
                <SubSection>
                    <TitleBox>
                        <Title>{translations.advancedSettings!.advancedRelevancyAlgorithmsLabel}</Title>
                    </TitleBox>
                </SubSection>
                <SubSection shadow={true} checked={values.searchQueryPriceDetection}>
                    <FieldBox>
                        <Checkbox
                            id='searchQueryPriceDetection'
                            checked={values.searchQueryPriceDetection}
                            onChange={handleChange}
                        />
                        <FieldBoxLabel>{translations.advancedSettings!.searchQueryPriceDetectionLabel}</FieldBoxLabel>
                    </FieldBox>
                </SubSection>
                <DividerLine />
                <SubSection shadow={true} checked={values.strictNounMatch}>
                    <FieldBox>
                        <Checkbox
                            id='strictNounMatch'
                            checked={values.strictNounMatch}
                            onChange={handleChange}
                        />
                        <FieldBoxLabel>{translations.advancedSettings!.strictNounMatchLabel}</FieldBoxLabel>
                    </FieldBox>
                </SubSection>
                <DividerLine />
                <SubSection shadow={true} checked={values.lastTermPartialMatching}>
                    <FieldBox>
                        <Checkbox
                            id='lastTermPartialMatching'
                            checked={values.lastTermPartialMatching}
                            onChange={handleChange}
                        />
                        <FieldBoxLabel>{translations.advancedSettings!.lastTermPartialMatchingLabel}</FieldBoxLabel>
                    </FieldBox>
                </SubSection>
                <DividerLine />
                <SubSection shadow={true} checked={values.exactMeasurementPhraseMatching}>
                    <FieldBox>
                        <Checkbox
                            id='exactMeasurementPhraseMatching'
                            checked={values.exactMeasurementPhraseMatching}
                            onChange={handleChange}
                        />
                        <FieldBoxLabel>{translations.advancedSettings!.exactMeasurementPhraseMatchingLabel}</FieldBoxLabel>
                    </FieldBox>
                </SubSection>
                <DividerLine />
                <SubSection shadow={true} checked={values.shopperTermPriority}>
                    <FieldBox>
                        <Checkbox
                            id='shopperTermPriority'
                            checked={values.shopperTermPriority}
                            onChange={handleChange}
                        />
                        <FieldBoxLabel>{translations.advancedSettings!.shopperTermPriorityLabel}</FieldBoxLabel>
                    </FieldBox>
                </SubSection>
                <DividerLine />
                <SubSection shadow={true} checked={values.maxTermsForLooseSearch}>
                    <FieldBox>
                        <Checkbox
                            id='maxTermsForLooseSearch'
                            checked={values.maxTermsForLooseSearch}
                            onChange={(event: ChangeEvent<HTMLInputElement>) => {
                                setFieldValue('threshold', initialValues.threshold);
                                handleChange(event);
                            }}
                        />
                        <FieldBoxLabel>
                            {translations.advancedSettings!.maxTermsforLooseSearchLabel}
                        </FieldBoxLabel>
                    </FieldBox>
                    <SubSection >
                        <FormControl sx={{ width: '387px' }}>
                            <InputLabel>{translations.advancedSettings!.thresholdLabel}</InputLabel>
                            <TextField
                                sx={{ background: theme.palette.primary.contrastText }}
                                size='small'
                                id='maxTermsForLooseSearchThreshold'
                                name='maxTermsForLooseSearchThreshold'
                                value={values.maxTermsForLooseSearchThreshold}
                                onChange={handleChange}
                                onKeyDown={() => setFieldTouched('maxTermsForLooseSearchThreshold')}
                                placeholder={'0'}
                                fullWidth
                                variant='outlined'
                                disabled={values.maxTermsForLooseSearch === false}
                                error={
                                    (errors.maxTermsForLooseSearchThreshold && touched.maxTermsForLooseSearchThreshold) ||
                                    false
                                }
                                helperText={<ErrorMessage name='maxTermsForLooseSearchThreshold' />}
                                data-automationtestid={`maxTermsForLooseSearchThreshold-form-textfield-${values.maxTermsForLooseSearch
                                    ? translations.advancedSettings!.enabledLabel
                                    : translations.advancedSettings!.disabledLabel}`}
                            />
                        </FormControl>
                    </SubSection>
                </SubSection>
                <DividerLine />
                <SubSection shadow={true} checked={values.subjectBasedRelevancyBoost}>
                    <FieldBox>
                        <Checkbox
                            id='subjectBasedRelevancyBoost'
                            checked={values.subjectBasedRelevancyBoost}
                            onChange={handleChange}
                        />
                        <FieldBoxLabel>{translations.advancedSettings!.subjectBasedRelevancyBoostLabel}</FieldBoxLabel>
                    </FieldBox>
                </SubSection>
            </Section>
        );
    };

export default AdvancedRelevancyAlgorithm;
