import { Feed } from '@/models/Feeds';
import React, { useState } from 'react';
import { FormikHelpers, FormikValues } from 'formik';
import Icons from '@/components/ui/common/elements/Icons';
import { FeedStreamingMode } from '@/enums/streaming-mode';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import { AdobeCommerceFormatConfig } from '@/models/AdobeCommerceFormatConfig';
import { Section, TitleBox, Title, SubTitle, CollapseButton, SubSection, FieldBox, FieldBoxLabel, FieldFlag, Wrapper } from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/styles/ProductSettings.style';

type FormData = Omit<Feed, 'formatConfig'> & { formatConfig: AdobeCommerceFormatConfig };

const ProductSettings: React.FC<
    {
        setFieldValue: FormikHelpers<FormData>['setFieldValue'],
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
            <Section isDisabled={values.streamingMode === FeedStreamingMode.WEBHOOK}>
                <SubSection>
                    <TitleBox>
                        <Title>
                            {translations.adobeCommerce!.productSettingsLabel}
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
                            onClick={() => setExpanded(!isExpanded)}
                        />
                    </TitleBox>
                    <SubTitle>
                        {translations.adobeCommerce!.productSettingsDescription}
                    </SubTitle>
                </SubSection>
                <Wrapper isDisabled={values.streamingMode === FeedStreamingMode.WEBHOOK}>
                    {
                        isExpanded
                        && <>

                            <SubSection
                                shadow={true}
                                checked={values.formatConfig.includeUrlHierarchy}
                            >
                                <FieldBox>
                                    <Checkbox
                                        id='formatConfig.includeUrlHierarchy'
                                        name='formatConfig.includeUrlHierarchy'
                                        checked={values.formatConfig.includeUrlHierarchy}
                                        onChange={(e) => setFieldValue('formatConfig.includeUrlHierarchy', e.target.checked)}
                                    />
                                    <FieldBoxLabel>{translations.adobeCommerce!.includeUrlHierarchy}</FieldBoxLabel>
                                </FieldBox>
                            </SubSection>

                            <SubSection
                                shadow={true}
                                checked={values.formatConfig.includeTierPrices}
                            >
                                <FieldBox>
                                    <Checkbox
                                        id='formatConfig.includeTierPrices'
                                        name='formatConfig.includeTierPrices'
                                        checked={values.formatConfig.includeTierPrices}
                                        onChange={(e) => setFieldValue('formatConfig.includeTierPrices', e.target.checked)}
                                    />
                                    <FieldBoxLabel>{translations.adobeCommerce!.includeTierPrices}</FieldBoxLabel>
                                </FieldBox>
                            </SubSection>

                            <SubSection
                                shadow={true}
                                checked={values.formatConfig.includeMenuCategories}
                            >
                                <FieldBox>
                                    <Checkbox
                                        id='formatConfig.includeMenuCategories'
                                        name='formatConfig.includeMenuCategories'
                                        checked={values.formatConfig.includeMenuCategories}
                                        onChange={(e) => setFieldValue('formatConfig.includeMenuCategories', e.target.checked)}
                                    />
                                    <FieldBoxLabel>{translations.adobeCommerce!.includeMenuCategories}</FieldBoxLabel>
                                </FieldBox>
                            </SubSection>

                            <SubSection
                                shadow={true}
                                checked={values.formatConfig.includeChildPrices}
                            >
                                <FieldBox>
                                    <Checkbox
                                        id='formatConfig.includeChildPrices'
                                        name='formatConfig.includeChildPrices'
                                        checked={values.formatConfig.includeChildPrices}
                                        onChange={(e) => setFieldValue('formatConfig.includeChildPrices', e.target.checked)}
                                    />
                                    <FieldBoxLabel>{translations.adobeCommerce!.includeChildPrices}</FieldBoxLabel>
                                </FieldBox>
                            </SubSection>

                            <SubSection
                                shadow={true}
                                checked={values.formatConfig.includeOutOfStock}
                            >
                                <FieldBox>
                                    <Checkbox
                                        id='formatConfig.includeOutOfStock'
                                        name='formatConfig.includeOutOfStock'
                                        checked={values.formatConfig.includeOutOfStock}
                                        onChange={(e) => setFieldValue('formatConfig.includeOutOfStock', e.target.checked)}
                                    />
                                    <FieldBoxLabel>{translations.adobeCommerce!.includeOutOfStock}</FieldBoxLabel>
                                </FieldBox>

                                <SubSection>
                                    <TitleBox>
                                        <Box>
                                            <Icons.AccessTimeOutlined color='warning' sx={{ fontSize: '16px' }} />
                                            <Icons.ArrowUpwardOutlined color='warning' sx={{ fontSize: '16px' }} />
                                        </Box>
                                        <FieldFlag>
                                            {translations.adobeCommerce!.mediumImpactOnDataSync}
                                        </FieldFlag>
                                    </TitleBox>
                                </SubSection>
                            </SubSection>

                            <SubSection
                                shadow={true}
                                checked={values.formatConfig.includeJsonConfig}
                            >
                                <FieldBox>
                                    <Checkbox
                                        id='formatConfig.includeJsonConfig'
                                        name='formatConfig.includeJsonConfig'
                                        checked={values.formatConfig.includeJsonConfig}
                                        onChange={(e) => setFieldValue('formatConfig.includeJsonConfig', e.target.checked)}
                                    />
                                    <FieldBoxLabel>{translations.adobeCommerce!.includeJsonConfig}</FieldBoxLabel>
                                </FieldBox>
                            </SubSection>
                        </>
                    }
                </Wrapper>
            </Section >
        );
    };

export default ProductSettings;
