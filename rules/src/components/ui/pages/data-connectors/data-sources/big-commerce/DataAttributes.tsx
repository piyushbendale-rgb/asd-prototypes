import { Feed } from '@/models/Feeds';
import React, { useState } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import { BigCommerceFormatConfig } from '@/models/BigCommerceFormatConfig';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import { FormikHelpers, FormikValues, FormikTouched, FormikErrors } from 'formik';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import MetaFieldForm from '@/components/ui/pages/data-connectors/data-sources/big-commerce/MetaFieldForm';
import { hierarchyDelimiterType } from '@/components/ui/pages/data-connectors/data-sources/big-commerce/constants';
import { Section, TitleBox, Title, SubTitle, CollapseButton, SubSection, FieldBox, FieldBoxLabel, InputLabel } from '@/components/ui/pages/data-connectors/data-sources/big-commerce/styles/DataAttributes.style';

type FormData = Omit<Feed, 'formatConfig'> & {
    formatConfig: BigCommerceFormatConfig & {
        metaFieldNamespaceKeyWhitelistArr: Array<{ key: string, namespace: string }>,
        variantMetaFieldNamespaceKeyWhitelistArr: Array<{ key: string, namespace: string }>
    }
} & { newUsername?: string, newPassword?: string };

const DataAttributes: React.FC<
    {
        setFieldValue: FormikHelpers<FormData>['setFieldValue'],
        setErrors: FormikHelpers<FormData>['setErrors'],
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'],
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        values: FormikValues
    }
> = (
    {
        setFieldValue,
        values
    }
) => {

        const { translations } = useTranslation();
        const { isSiteIndexedAlready } = useAppSelector((state: RootState) => state.feedsState);
        const [isExpanded, setExpanded] = useState(!isSiteIndexedAlready);

        return (
            <Section>
                <SubSection>
                    <TitleBox>
                        <Title>{translations.bigCommerce!.dataAttributesLabel}</Title>
                        <CollapseButton
                            icon={'CompressOutlined'}
                            onClick={() => setExpanded(!isExpanded)}
                        />
                    </TitleBox>
                    <SubTitle>
                        {translations.bigCommerce!.dataAttributesDescription}
                    </SubTitle>
                </SubSection>

                {
                    isExpanded
                    && <>

                        <FieldBox>
                            <Box width={'50%'}>
                                <SubSection>
                                    <InputLabel>
                                        {translations.bigCommerce!.hierarchyDelimiter}
                                    </InputLabel>
                                    <StandardSelect
                                        fullWidth
                                        size='small'
                                        displayEmpty
                                        variant='outlined'
                                        name='formatConfig.hierarchyDelimiter'
                                        value={values.formatConfig.hierarchyDelimiter}
                                        onChange={(event: any) => setFieldValue('formatConfig.hierarchyDelimiter', event.target.value)}
                                    >
                                        {Object.keys(hierarchyDelimiterType).map((type: string, index: number) => (
                                            <MenuItem key={index} value={type}>
                                                {hierarchyDelimiterType[type]}
                                            </MenuItem>
                                        ))}
                                    </StandardSelect>
                                </SubSection>
                            </Box>
                            <Box width={'50%'}>
                                <SubSection>
                                    <InputLabel>
                                        {translations.bigCommerce!.thumbSize}
                                    </InputLabel>
                                    <TextField
                                        fullWidth
                                        size='small'
                                        id='formatConfig.thumbSize'
                                        name='formatConfig.thumbSize'
                                        variant='outlined'
                                        value={values.formatConfig.thumbSize}
                                        onChange={(event) => setFieldValue('formatConfig.thumbSize', event.target.value)}
                                    />
                                </SubSection>
                            </Box>
                        </FieldBox>

                        <SubSection
                            shadow={true}
                            checked={values.formatConfig.includeCustomFields}
                        >
                            <FieldBox>
                                <Checkbox
                                    id='formatConfig.includeCustomFields'
                                    name='formatConfig.includeCustomFields'
                                    checked={values.formatConfig.includeCustomFields}
                                    onChange={(e) => setFieldValue('formatConfig.includeCustomFields', e.target.checked)}
                                />
                                <FieldBoxLabel>{translations.bigCommerce!.includeCustomFields}</FieldBoxLabel>
                            </FieldBox>

                            {values.formatConfig.includeCustomFields
                                && <>
                                    <SubSection
                                        shadow={true}
                                    >
                                        <FieldBox>
                                            <Checkbox
                                                id='formatConfig.preserveLegacyCustomFields'
                                                name='formatConfig.preserveLegacyCustomFields'
                                                checked={values.formatConfig.preserveLegacyCustomFields}
                                                onChange={(e) => setFieldValue('formatConfig.preserveLegacyCustomFields', e.target.checked)}
                                            />
                                            <FieldBoxLabel>{translations.bigCommerce!.preserveLegacyCustomFields}</FieldBoxLabel>
                                        </FieldBox>
                                    </SubSection>
                                </>
                            }
                        </SubSection>

                        <SubSection
                            shadow={true}
                            checked={values.formatConfig.includeMetaFields}
                        >
                            <FieldBox>
                                <Checkbox
                                    id='formatConfig.includeMetaFields'
                                    name='formatConfig.includeMetaFields'
                                    checked={values.formatConfig.includeMetaFields}
                                    onChange={(e) => setFieldValue('formatConfig.includeMetaFields', e.target.checked)}
                                />
                                <FieldBoxLabel>{translations.bigCommerce!.includeMetaFields}</FieldBoxLabel>
                            </FieldBox>

                            {values.formatConfig.includeMetaFields
                                &&
                                <SubSection>
                                    <MetaFieldForm
                                        setFieldValue={setFieldValue}
                                        values={values}
                                        fieldName={'metaFieldNamespaceKeyWhitelistArr'}
                                    />
                                </SubSection>
                            }
                        </SubSection>

                        <SubSection
                            shadow={true}
                            checked={values.formatConfig.includeVariantMetaFields}
                        >
                            <FieldBox>
                                <Checkbox
                                    id='formatConfig.includeVariantMetaFields'
                                    name='formatConfig.includeVariantMetaFields'
                                    checked={values.formatConfig.includeVariantMetaFields}
                                    onChange={(e) => setFieldValue('formatConfig.includeVariantMetaFields', e.target.checked)}
                                />
                                <FieldBoxLabel>{translations.bigCommerce!.includeVariantMetaFields}</FieldBoxLabel>
                            </FieldBox>

                            {values.formatConfig.includeVariantMetaFields
                                && <SubSection>
                                    <MetaFieldForm
                                        setFieldValue={setFieldValue}
                                        values={values}
                                        fieldName={'variantMetaFieldNamespaceKeyWhitelistArr'}
                                    />
                                </SubSection>
                            }
                        </SubSection>

                        <SubSection
                            shadow={true}
                            checked={values.formatConfig.skuOptions}
                        >
                            <FieldBox>
                                <Checkbox
                                    id='formatConfig.skuOptions'
                                    name='formatConfig.skuOptions'
                                    checked={values.formatConfig.skuOptions}
                                    onChange={(e) => setFieldValue('formatConfig.skuOptions', e.target.checked)}
                                />
                                <FieldBoxLabel>{translations.bigCommerce!.skuOptions}</FieldBoxLabel>
                            </FieldBox>

                            {values.formatConfig.skuOptions
                                && <>
                                    <SubSection
                                        shadow={true}
                                    >
                                        <FieldBox>
                                            <Checkbox
                                                id='formatConfig.preserveOptionSortOrder'
                                                name='formatConfig.preserveOptionSortOrder'
                                                checked={values.formatConfig.preserveOptionSortOrder}
                                                onChange={(e) => setFieldValue('formatConfig.preserveOptionSortOrder', e.target.checked)}
                                            />
                                            <FieldBoxLabel>{translations.bigCommerce!.preserveOptionSortOrder}</FieldBoxLabel>
                                        </FieldBox>
                                    </SubSection>
                                </>
                            }
                        </SubSection>

                        <SubSection
                            shadow={true}
                            checked={values.formatConfig.includeGPSFields}
                        >
                            <FieldBox>
                                <Checkbox
                                    id='formatConfig.includeGPSFields'
                                    name='formatConfig.includeGPSFields'
                                    checked={values.formatConfig.includeGPSFields}
                                    onChange={(e) => setFieldValue('formatConfig.includeGPSFields', e.target.checked)}
                                />
                                <FieldBoxLabel>{translations.bigCommerce!.includeGPSFields}</FieldBoxLabel>
                            </FieldBox>
                        </SubSection>

                        <SubSection
                            shadow={true}
                            checked={values.formatConfig.includeProductRules}
                        >
                            <FieldBox>
                                <Checkbox
                                    id='formatConfig.includeProductRules'
                                    name='formatConfig.includeProductRules'
                                    checked={values.formatConfig.includeProductRules}
                                    onChange={(e) => setFieldValue('formatConfig.includeProductRules', e.target.checked)}
                                />
                                <FieldBoxLabel>{translations.bigCommerce!.includeProductRules}</FieldBoxLabel>
                            </FieldBox>
                        </SubSection>

                        <SubSection
                            shadow={true}
                            checked={values.formatConfig.includeProductVariantOptions}
                        >
                            <FieldBox>
                                <Checkbox
                                    id='formatConfig.includeProductVariantOptions'
                                    name='formatConfig.includeProductVariantOptions'
                                    checked={values.formatConfig.includeProductVariantOptions}
                                    onChange={(e) => setFieldValue('formatConfig.includeProductVariantOptions', e.target.checked)}
                                />
                                <FieldBoxLabel>{translations.bigCommerce!.includeProductVariantOptions}</FieldBoxLabel>
                            </FieldBox>
                        </SubSection>
                    </>
                }
            </Section>
        );
    };

export default DataAttributes;
