import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import theme from '@/components/theme';
import { FeedNameType } from '@/enums/feed-name-type';
import { FeedStreamingMode } from '@/enums/streaming-mode';
import { ShopifyFormatConfig } from '@/models/ShopifyFormatConfig';
import { RootState, useAppSelector, useTranslation } from '@/store';
import FormControl from '@/components/ui/common/elements/form/FormControl';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { FormikHelpers, FormikValues, FormikTouched, FormikErrors, ErrorMessage } from 'formik';
import { Section, TitleBox, Title, SubTitle, CollapseButton, SubSection, FieldBox, FieldBoxLabel, InputLabel } from '@/components/ui/pages/data-connectors/data-sources/shopify/styles/ProductDataSource.style';

type FormData = Omit<Feed, 'formatConfig'> & {
    formatConfig: ShopifyFormatConfig & {
        metaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>,
        variantMetaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>
    }
};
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
        const shopify = useAppSelector((state: RootState) => state.shopifyEtlState);
        const { isSiteIndexedAlready } = useAppSelector((state: RootState) => state.feedsState);
        const [isManuallyExpanded, setManuallyExpanded] = useState(!isSiteIndexedAlready);

        const hasSectionErrors = Boolean(
            errors.formatConfig?.publicationId && touched.formatConfig?.publicationId
        );

        if (hasSectionErrors && !isManuallyExpanded) {
            setManuallyExpanded(true);
        }

        return (
            <Section>
                <SubSection>
                    <TitleBox>
                        <Title>{translations.shopify!.productDataSourceLabel}</Title>
                        <CollapseButton
                            icon={'CompressOutlined'}
                            disabled={hasSectionErrors}
                            onClick={() => setManuallyExpanded(!isManuallyExpanded)}
                        />
                    </TitleBox>
                    <SubTitle>
                        {translations.shopify!.productDataSourceDescription}
                    </SubTitle>
                </SubSection>

                {
                    isManuallyExpanded
                    && <>
                        <SubSection>
                            <InputLabel>
                                {translations.shopify!.publicationId}
                            </InputLabel>
                            <FormControl sx={{ width: '50%' }}>
                                <StandardSelect
                                    sx={{ background: theme.palette.primary.contrastText }}
                                    size='small'
                                    displayEmpty
                                    variant='outlined'
                                    name='publicationId'
                                    value={values.formatConfig.publicationId ?? ''}
                                    error={touched.formatConfig?.publicationId && Boolean(errors.formatConfig?.publicationId ?? false)}
                                    helperText={<ErrorMessage name='formatConfig.publicationId' />}
                                    onChange={(event: any) => {
                                        if (event.target.value === '') {
                                            setFieldValue('formatConfig.includeUnpublished', true);
                                            setFieldValue('formatConfig.publicationId', null);
                                            setFieldValue('formatConfig.publicationName', null);
                                        }
                                        else {
                                            const publication = shopify.publications?.find(p => p.id === event.target.value);
                                            setFieldValue('formatConfig.includeUnpublished', false);
                                            setFieldValue('formatConfig.publicationId', publication?.id);
                                            setFieldValue('formatConfig.publicationName', publication?.name);
                                        }
                                    }}
                                >
                                    <MenuItem key={0} value={''}>
                                        {translations.shopify!.publicationIdSelectAllLabel}
                                    </MenuItem>
                                    {(shopify.publications ?? []).map((publication, index) => (
                                        <MenuItem key={index + 1} value={publication.id}>
                                            {
                                                translations.shopify!.publicationLabel
                                                    .replace('__name__', publication.name)
                                                    .replace('__productCount__', `${publication.productsCount}`)
                                            }
                                        </MenuItem>
                                    ))}
                                </StandardSelect>
                            </FormControl>
                        </SubSection>

                        {!values.formatConfig.includeUnpublished
                            && <SubSection
                                shadow={true}
                                checked={values.formatConfig.includeDraftStatus}
                            >
                                <FieldBox>
                                    <Checkbox
                                        id='formatConfig.includeDraftStatus'
                                        name='formatConfig.includeDraftStatus'
                                        checked={values.formatConfig.includeDraftStatus}
                                        onChange={(e) => setFieldValue('formatConfig.includeDraftStatus', e.target.checked)}
                                    />
                                    <FieldBoxLabel>{translations.shopify!.includeDraftStatus}</FieldBoxLabel>
                                </FieldBox>
                            </SubSection>
                        }

                        {values.formatConfig.includeUnpublished
                            && <SubSection
                                shadow={true}
                                checked={values.formatConfig.excludeArchivedStatus}
                            >
                                <FieldBox>
                                    <Checkbox
                                        id='formatConfig.excludeArchivedStatus'
                                        name='formatConfig.excludeArchivedStatus'
                                        checked={values.formatConfig.excludeArchivedStatus}
                                        onChange={(e) => setFieldValue('formatConfig.excludeArchivedStatus', e.target.checked)}
                                    />
                                    <FieldBoxLabel>{translations.shopify!.excludeArchivedStatus}</FieldBoxLabel>
                                </FieldBox>
                            </SubSection>
                        }

                        <SubSection
                            shadow={true}
                            checked={values.formatConfig.excludeOutOfStockProducts}
                        >
                            <FieldBox>
                                <Checkbox
                                    id='formatConfig.excludeOutOfStockProducts'
                                    name='formatConfig.excludeOutOfStockProducts'
                                    checked={values.formatConfig.excludeOutOfStockProducts}
                                    onChange={(e) => setFieldValue('formatConfig.excludeOutOfStockProducts', e.target.checked)}
                                />
                                <FieldBoxLabel>{translations.shopify!.excludeOutOfStockProducts}</FieldBoxLabel>
                            </FieldBox>
                        </SubSection>

                        <SubSection
                            shadow={true}
                            checked={values.formatConfig.excludeOutOfStockVariants}
                        >
                            <FieldBox>
                                <Checkbox
                                    id='formatConfig.excludeOutOfStockVariants'
                                    name='formatConfig.excludeOutOfStockVariants'
                                    checked={values.formatConfig.excludeOutOfStockVariants}
                                    onChange={(e) => setFieldValue('formatConfig.excludeOutOfStockVariants', e.target.checked)}
                                />
                                <FieldBoxLabel>{translations.shopify!.excludeOutOfStockVariants}</FieldBoxLabel>
                            </FieldBox>
                        </SubSection>

                        {values.streamingMode !== FeedStreamingMode.WEBHOOK &&
                            values.name === FeedNameType.CATALOG &&
                            !values.formatConfig.includeUnpublished &&
                            (values.formatConfig.apiVersion || shopify.defaultShopifyAPIVersion) >= '2026-07'
                            && <SubSection
                                shadow={true}
                                checked={Boolean(values.formatConfig.downloadPublishedVariants)}
                            >
                                <FieldBox>
                                    <Checkbox
                                        id='formatConfig.downloadPublishedVariants'
                                        name='formatConfig.downloadPublishedVariants'
                                        checked={Boolean(values.formatConfig.downloadPublishedVariants)}
                                        onChange={(e) => setFieldValue('formatConfig.downloadPublishedVariants', e.target.checked)}
                                    />
                                    <FieldBoxLabel>{translations.shopify!.includeOnlyPublishedVariants}</FieldBoxLabel>
                                </FieldBox>
                            </SubSection>
                        }

                        <SubSection
                            shadow={true}
                            checked={values.formatConfig.supportCombinedListings}
                        >
                            {values.streamingMode === FeedStreamingMode.WEBHOOK &&
                                <InputLabel>
                                    {translations.shopify!.liveIndexingCombinedListingWarning}
                                </InputLabel>
                            }
                            <FieldBox>
                                <Checkbox
                                    id='formatConfig.supportCombinedListings'
                                    name='formatConfig.supportCombinedListings'
                                    checked={values.formatConfig.supportCombinedListings}
                                    onChange={(e) => setFieldValue('formatConfig.supportCombinedListings', e.target.checked)}
                                    disabled={values.streamingMode === FeedStreamingMode.WEBHOOK}
                                />
                                <FieldBoxLabel>{translations.shopify!.supportCombinedListings}</FieldBoxLabel>
                            </FieldBox>
                        </SubSection>
                    </>
                }
            </Section >
        );
    };

export default ProductDataSource;
