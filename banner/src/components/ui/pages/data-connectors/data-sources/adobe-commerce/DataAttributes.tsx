import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import Icons from '@/components/ui/common/elements/Icons';
import { FeedStreamingMode } from '@/enums/streaming-mode';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import { AdobeCommerceFormatConfig } from '@/models/AdobeCommerceFormatConfig';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { separators } from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/constants';
import { Section, TitleBox, Title, SubTitle, CollapseButton, SubSection, FieldBox, FieldBoxLabel, InputLabel, FieldFlag, Wrapper } from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/styles/DataAttributes.style';

type FormData = Omit<Feed, 'formatConfig'> & { formatConfig: AdobeCommerceFormatConfig };

const DataAttributes: React.FC<
    {
        setFieldValue: FormikHelpers<FormData>['setFieldValue'],
        values: FormikValues,
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
    }
> = (
    {
        setFieldValue,
        values,
        errors,
        touched
    }
) => {

        const { translations } = useTranslation();
        const { isSiteIndexedAlready } = useAppSelector((state: RootState) => state.feedsState);
        const [isManuallyExpanded, setManuallyExpanded] = useState(!isSiteIndexedAlready);

        const hasSectionErrors = Boolean(
            errors.formatConfig?.multiValuedSeparator && touched.formatConfig?.multiValuedSeparator
            || errors.formatConfig?.hierarchySeparator && touched.formatConfig?.hierarchySeparator
        );

        if (hasSectionErrors && !isManuallyExpanded) {
            setManuallyExpanded(true);
        }

        return (
            <Section isDisabled={values.streamingMode === FeedStreamingMode.WEBHOOK}>
                <SubSection>
                    <TitleBox>
                        <Title>
                            {translations.adobeCommerce!.dataAttributesLabel}
                            {
                                values.streamingMode === FeedStreamingMode.WEBHOOK
                                && <Tooltip
                                    title={translations.adobeCommerce!.disableFeatureTooltip}
                                    placement='top'
                                >
                                    <span><Icons.InfoOutlined /></span>
                                </Tooltip>
                            }
                        </Title>
                        <CollapseButton
                            icon={'CompressOutlined'}
                            disabled={hasSectionErrors}
                            onClick={() => setManuallyExpanded(!isManuallyExpanded)}
                        />
                    </TitleBox>
                    <SubTitle>
                        {translations.adobeCommerce!.dataAttributesDescription}
                    </SubTitle>
                </SubSection>
                <Wrapper isDisabled={values.streamingMode === FeedStreamingMode.WEBHOOK}>
                    {
                        isManuallyExpanded
                        && <>

                            <SubSection
                                shadow={true}
                                checked={true}
                            >
                                <FieldBox>
                                    <Checkbox checked={true} />
                                    <FieldBoxLabel>{translations.adobeCommerce!.ignoreFields}</FieldBoxLabel>
                                </FieldBox>

                                <SubSection>
                                    <TextField
                                        fullWidth
                                        size='small'
                                        id='formatConfig.ignoreFields'
                                        name='formatConfig.ignoreFields'
                                        variant='outlined'
                                        value={values.formatConfig.ignoreFields}
                                        placeholder={translations.adobeCommerce!.ignoreFieldsPlaceholder}
                                        onChange={(event) => setFieldValue('formatConfig.ignoreFields', event.target.value)}
                                    />
                                </SubSection>

                                <SubSection>
                                    <TitleBox>
                                        <Box>
                                            <Icons.AccessTimeOutlined color='success' sx={{ fontSize: '16px' }} />
                                            <Icons.ArrowDownwardOutlined color='success' sx={{ fontSize: '16px' }} />
                                        </Box>
                                        <FieldFlag>
                                            {translations.adobeCommerce!.positiveImpactOnDataSync}
                                        </FieldFlag>
                                    </TitleBox>
                                </SubSection>
                            </SubSection>

                            <SubSection>
                                <InputLabel>
                                    {translations.adobeCommerce!.multiValuedSeparator}
                                    <span> *</span>
                                </InputLabel>
                                <StandardSelect
                                    fullWidth
                                    size='small'
                                    displayEmpty
                                    name='multiValuedSeparator'
                                    variant='outlined'
                                    value={values.formatConfig.multiValuedSeparator}
                                    onChange={(event: any) => setFieldValue('formatConfig.multiValuedSeparator', event.target.value)}
                                    error={touched.formatConfig?.multiValuedSeparator && Boolean(errors.formatConfig?.multiValuedSeparator)}
                                    helperText={<ErrorMessage name='formatConfig.multiValuedSeparator' />}
                                >
                                    {Object.keys(separators).map((type: string, index: number) => (
                                        <MenuItem key={index} value={type}>
                                            {separators[type]}
                                        </MenuItem>
                                    ))}
                                </StandardSelect>
                            </SubSection>

                            <SubSection>
                                <InputLabel>
                                    {translations.adobeCommerce!.hierarchySeparator}
                                    <span> *</span>
                                </InputLabel>
                                <StandardSelect
                                    fullWidth
                                    size='small'
                                    displayEmpty
                                    name='hierarchySeparator'
                                    variant='outlined'
                                    value={values.formatConfig.hierarchySeparator}
                                    onChange={(event: any) => setFieldValue('formatConfig.hierarchySeparator', event.target.value)}
                                    error={touched.formatConfig?.hierarchySeparator && Boolean(errors.formatConfig?.hierarchySeparator)}
                                    helperText={<ErrorMessage name='formatConfig.hierarchySeparator' />}
                                >
                                    {Object.keys(separators).map((type: string, index: number) => (
                                        <MenuItem key={index} value={type}>
                                            {separators[type]}
                                        </MenuItem>
                                    ))}
                                </StandardSelect>
                            </SubSection>

                        </>
                    }
                </Wrapper>
            </Section>
        );
    };

export default DataAttributes;
