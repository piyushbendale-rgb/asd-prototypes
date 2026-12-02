import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import theme from '@/components/theme';
import { RootState, useAppSelector, useTranslation } from '@/store';
import { BigCommerceFormatConfig } from '@/models/BigCommerceFormatConfig';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import { FormikHelpers, FormikValues, FormikTouched, FormikErrors } from 'formik';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { Section, TitleBox, Title, SubTitle, CollapseButton, SubSection, FieldBox, FieldBoxLabel, InputLabel } from '@/components/ui/pages/data-connectors/data-sources/big-commerce/styles/ProductDataSource.style';

type FormData = Omit<Feed, 'formatConfig'> & {
    formatConfig: BigCommerceFormatConfig & {
        metaFieldNamespaceKeyWhitelistArr: Array<{ key: string, namespace: string }>,
        variantMetaFieldNamespaceKeyWhitelistArr: Array<{ key: string, namespace: string }>
    }
} & { newUsername?: string, newPassword?: string };

const ProductDataSource: React.FC<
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

        const { translations } = useTranslation();
        const bigCommerce = useAppSelector((state: RootState) => state.bigCommerceEtlState);
        const { isSiteIndexedAlready } = useAppSelector((state: RootState) => state.feedsState);
        const [isExpanded, setExpanded] = useState(!isSiteIndexedAlready);

        return (
            <Section>
                <SubSection>
                    <TitleBox>
                        <Title>{translations.bigCommerce!.productDataSourceLabel}</Title>
                        <CollapseButton
                            icon={'CompressOutlined'}
                            onClick={() => setExpanded(!isExpanded)}
                        />
                    </TitleBox>
                    <SubTitle>
                        {translations.bigCommerce!.productDataSourceDescription}
                    </SubTitle>
                </SubSection>

                {
                    isExpanded
                    && <>
                        <SubSection
                            shadow={true}
                            checked={values.formatConfig.enableMultiStorefront}
                        >
                            <FieldBox>
                                <Checkbox
                                    id='formatConfig.enableMultiStorefront'
                                    name='formatConfig.enableMultiStorefront'
                                    checked={values.formatConfig.enableMultiStorefront}
                                    onChange={(e) => setFieldValue('formatConfig.enableMultiStorefront', e.target.checked)}
                                />
                                <FieldBoxLabel>{translations.bigCommerce!.enableMultiStorefront}</FieldBoxLabel>
                            </FieldBox>

                            {values.formatConfig.enableMultiStorefront && bigCommerce.channels && bigCommerce.channels.length > 0
                                && <>
                                    <SubSection>
                                        <InputLabel>
                                            {translations.bigCommerce!.activeChannel}
                                        </InputLabel>
                                        <StandardSelect
                                            sx={{ background: theme.palette.primary.contrastText }}
                                            size='small'
                                            displayEmpty
                                            variant='outlined'
                                            name='formatConfig.activeChannel'
                                            value={values.formatConfig.activeChannel ?? ''}
                                            error={touched.formatConfig?.activeChannel && Boolean(errors?.formatConfig?.activeChannel ?? false)}
                                            onChange={(event: any) => setFieldValue('formatConfig.activeChannel', event.target.value)}
                                        >
                                            <MenuItem disabled key={0} value={''} className='empty-placeholder'>
                                                {translations.bigCommerce!.activeChannelSelectLabel}
                                            </MenuItem>
                                            {bigCommerce.channels.map((channel, index) => (
                                                <MenuItem key={index + 1} value={channel.id}>
                                                    {channel.name}
                                                </MenuItem>
                                            ))}
                                        </StandardSelect>
                                    </SubSection>

                                    <SubSection
                                        shadow={true}
                                    >
                                        <FieldBox>
                                            <Checkbox
                                                id='formatConfig.filterProductsByChannel'
                                                name='formatConfig.filterProductsByChannel'
                                                checked={values.formatConfig.filterProductsByChannel}
                                                onChange={(e) => setFieldValue('formatConfig.filterProductsByChannel', e.target.checked)}
                                            />
                                            <FieldBoxLabel>{translations.bigCommerce!.filterProductsByChannel}</FieldBoxLabel>
                                        </FieldBox>
                                    </SubSection>
                                </>
                            }
                        </SubSection>

                        <SubSection
                            shadow={true}
                            checked={values.formatConfig.excludeInvisible}
                        >
                            <FieldBox>
                                <Checkbox
                                    id='formatConfig.excludeInvisible'
                                    name='formatConfig.excludeInvisible'
                                    checked={values.formatConfig.excludeInvisible}
                                    onChange={(e) => setFieldValue('formatConfig.excludeInvisible', e.target.checked)}
                                />
                                <FieldBoxLabel>{translations.bigCommerce!.excludeInvisible}</FieldBoxLabel>
                            </FieldBox>
                        </SubSection>

                        <SubSection
                            shadow={true}
                            checked={values.formatConfig.includeOutOfStockOptions}
                        >
                            <FieldBox>
                                <Checkbox
                                    id='formatConfig.includeOutOfStockOptions'
                                    name='formatConfig.includeOutOfStockOptions'
                                    checked={values.formatConfig.includeOutOfStockOptions}
                                    onChange={(e) => setFieldValue('formatConfig.includeOutOfStockOptions', e.target.checked)}
                                />
                                <FieldBoxLabel>{translations.bigCommerce!.includeOutOfStockOptions}</FieldBoxLabel>
                            </FieldBox>
                        </SubSection>
                    </>
                }
            </Section>
        );
    };

export default ProductDataSource;
