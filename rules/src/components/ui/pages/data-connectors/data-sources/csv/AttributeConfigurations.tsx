import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import { CSVFormatConfig } from '@/models/CSVFormatConfig';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { FormikHelpers, FormikValues, FormikTouched, FormikErrors, ErrorMessage } from 'formik';
import { encodingOptions, delimiterOptions, quoteCharacter } from '@/components/ui/pages/data-connectors/data-sources/csv/constants';
import { Section, TitleBox, Title, SubSection, SubTitle, InputLabel, CollapseButton, FieldBox } from '@/components/ui/pages/data-connectors/data-sources/csv/styles/AttributeConfigurations.style';

type FormData = Omit<Feed, 'formatConfig'> & { formatConfig: CSVFormatConfig } & { newUsername?: string, newPassword?: string };

const AttributeConfigurations: React.FC<
    {
        values: FormikValues;
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'];
    }
> = (
    {
        values,
        errors,
        touched,
        setFieldValue,
    }
) => {

        const { isSiteIndexedAlready } = useAppSelector((state: RootState) => state.feedsState);
        const { translations } = useTranslation();
        const [isManuallyExpanded, setManuallyExpanded] = useState(!isSiteIndexedAlready);

        const hasSectionErrors = Boolean(
            (errors.formatConfig?.delimiter && touched.formatConfig?.delimiter)
            || (errors.formatConfig?.quoteCharacter && touched.formatConfig?.quoteCharacter)
        );

        if (hasSectionErrors && !isManuallyExpanded) {
            setManuallyExpanded(true);
        }

        return (
            <Section>
                <SubSection>
                    <TitleBox>
                        <Title>{translations.csv!.attributeConfigurationLabel}</Title>
                        <CollapseButton
                            icon={'CompressOutlined'}
                            disabled={hasSectionErrors}
                            onClick={() => setManuallyExpanded(!isManuallyExpanded)}
                        />
                    </TitleBox>
                    <SubTitle>
                        {translations.csv!.attributeConfigurationDescription}
                    </SubTitle>
                </SubSection>

                {
                    isManuallyExpanded
                    && <>
                        <SubSection>
                            <InputLabel>{translations.csv!.encodingLabel}</InputLabel>
                            <StandardSelect
                                fullWidth
                                size='small'
                                displayEmpty
                                name='encoding'
                                variant='outlined'
                                value={values.encoding}
                                error={touched.encoding && Boolean(errors?.encoding ?? false)}
                                onChange={(event: any) => setFieldValue('encoding', event.target.value)}
                            >
                                {Object.keys(encodingOptions).map((type: string, index: number) => (
                                    <MenuItem key={index} value={type}>
                                        {encodingOptions[type]}
                                    </MenuItem>
                                ))}
                            </StandardSelect>
                        </SubSection>

                        <FieldBox>
                            <Box sx={{ width: '50%' }}>
                                <SubSection>
                                    <InputLabel>
                                        {translations.csv!.delimiterLabel}
                                        <span> *</span>
                                    </InputLabel>
                                    <StandardSelect
                                        fullWidth
                                        size='small'
                                        displayEmpty
                                        name='formatConfig.delimiter'
                                        variant='outlined'
                                        value={values.formatConfig.delimiter}
                                        error={touched?.formatConfig?.delimiter && Boolean(errors?.formatConfig?.delimiter ?? false)}
                                        onChange={(event: any) => setFieldValue('formatConfig.delimiter', event.target.value)}
                                        helperText={<ErrorMessage name='formatConfig.delimiter' />}
                                    >
                                        {Object.keys(delimiterOptions).map((type: string, index: number) => (
                                            <MenuItem key={index} value={type}>
                                                {delimiterOptions[type]}
                                            </MenuItem>
                                        ))}
                                    </StandardSelect>
                                </SubSection>
                            </Box>

                            <Box sx={{ width: '50%' }}>
                                <SubSection>
                                    <InputLabel>
                                        {translations.csv!.quoteCharacterLabel}
                                        <span> *</span>
                                    </InputLabel>
                                    <StandardSelect
                                        size='small'
                                        fullWidth
                                        displayEmpty
                                        variant='outlined'
                                        name='formatConfig.quoteCharacter'
                                        value={values.formatConfig.quoteCharacter}
                                        error={touched?.formatConfig?.quoteCharacter && Boolean(errors?.formatConfig?.quoteCharacter ?? false)}
                                        onChange={(event: any) => setFieldValue('formatConfig.quoteCharacter', event.target.value)}
                                        helperText={<ErrorMessage name='formatConfig.quoteCharacter' />}
                                    >
                                        {Object.keys(quoteCharacter).map((type: string, index: number) => (
                                            <MenuItem key={index} value={type}>
                                                {quoteCharacter[type]}
                                            </MenuItem>
                                        ))}
                                    </StandardSelect>
                                </SubSection>
                            </Box>

                        </FieldBox>
                    </>
                }
            </Section>
        );
    };

export default AttributeConfigurations;
