import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import { XMLFormatConfig } from '@/models/XMLFormatConfig';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { FormikHelpers, FormikValues, FormikTouched, FormikErrors, ErrorMessage } from 'formik';
import { encodingOptions } from '@/components/ui/pages/data-connectors/data-sources/xml/constants';
import { Section, TitleBox, Title, SubSection, SubTitle, InputLabel, CollapseButton, FieldBox, FieldBoxLabel } from '@/components/ui/pages/data-connectors/data-sources/xml/styles/AttributeConfigurations.style';

type FormData = Omit<Feed, 'formatConfig'> & { formatConfig: XMLFormatConfig } & { newUsername?: string, newPassword?: string };

const AttributeConfigurations: React.FC<
    {
        setFieldValue: FormikHelpers<FormData>['setFieldValue'],
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'],
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        values: FormikValues
    }
> = (
    {
        setFieldValue,
        errors,
        touched,
        values
    }
) => {

        const { isSiteIndexedAlready } = useAppSelector((state: RootState) => state.feedsState);
        const [isManuallyExpanded, setManuallyExpanded] = useState(!isSiteIndexedAlready);

        const hasSectionErrors = Boolean(
            (errors.formatConfig?.recordElementName && touched.formatConfig?.recordElementName)
            || (errors.formatConfig?.uniqueKeyFieldName && touched.formatConfig?.uniqueKeyFieldName)
        );

        if (hasSectionErrors && !isManuallyExpanded) {
            setManuallyExpanded(true);
        }

        const { translations } = useTranslation();

        return (
            <Section>
                <SubSection>
                    <TitleBox>
                        <Title>{translations.xml!.attributeConfigurationLabel}</Title>
                        <CollapseButton
                            icon={'CompressOutlined'}
                            disabled={hasSectionErrors}
                            onClick={() => setManuallyExpanded(!isManuallyExpanded)}
                        />
                    </TitleBox>
                    <SubTitle>
                        {translations.xml!.attributeConfigurationDescription}
                    </SubTitle>
                </SubSection>

                {
                    isManuallyExpanded
                    && <>
                        <SubSection>
                            <InputLabel>
                                {translations.xml!.encodingLabel}
                            </InputLabel>
                            <StandardSelect
                                size='small'
                                fullWidth
                                displayEmpty
                                variant='outlined'
                                name='encoding'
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
                                        {translations.xml!.recordElementLabel}
                                        <span> *</span>
                                    </InputLabel>
                                    <TextField
                                        fullWidth
                                        size='small'
                                        id='formatConfig.recordElementName'
                                        name='formatConfig.recordElementName'
                                        variant='outlined'
                                        value={values.formatConfig?.recordElementName}
                                        placeholder={translations.xml!.recordElementPlaceholder}
                                        onChange={(event) => setFieldValue('formatConfig.recordElementName', event.target.value)}
                                        error={(errors?.formatConfig?.recordElementName && touched.formatConfig?.recordElementName) || false}
                                        helperText={<ErrorMessage name='formatConfig.recordElementName' />}
                                    />
                                </SubSection>
                            </Box>

                            <Box sx={{ width: '50%' }}>
                                <SubSection>
                                    <InputLabel>
                                        {translations.xml!.uniqueKeyLabel}
                                        <span> *</span>
                                    </InputLabel>
                                    <TextField
                                        fullWidth
                                        size='small'
                                        id='formatConfig.uniqueKeyFieldName'
                                        name='formatConfig.uniqueKeyFieldName'
                                        variant='outlined'
                                        value={values.formatConfig?.uniqueKeyFieldName}
                                        placeholder={translations.xml!.uniqueKeyPlaceholder}
                                        onChange={(event) => setFieldValue('formatConfig.uniqueKeyFieldName', event.target.value)}
                                        error={(errors?.formatConfig?.uniqueKeyFieldName && touched?.formatConfig?.uniqueKeyFieldName) || false}
                                        helperText={<ErrorMessage name='formatConfig.uniqueKeyFieldName' />}
                                    />
                                </SubSection>
                            </Box>

                        </FieldBox>
                        <SubSection
                            shadow={true}
                        >
                            <FieldBox>
                                <Checkbox
                                    id='formatConfig.disableTidy'
                                    name='formatConfig.disableTidy'
                                    checked={values?.formatConfig?.disableTidy}
                                    onChange={(e) => setFieldValue('formatConfig.disableTidy', e.target.checked)}
                                />
                                <FieldBoxLabel>{translations.xml!.disableXMLTidy}</FieldBoxLabel>
                            </FieldBox>
                        </SubSection>
                    </>
                }
            </Section>
        );
    };

export default AttributeConfigurations;
