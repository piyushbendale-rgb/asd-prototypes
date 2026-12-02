import { Feed } from '@/models/Feeds';
import theme from '@/components/theme';
import React, { useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import { FeedStreamingMode } from '@/enums/streaming-mode';
import Box from '@/components/ui/common/elements/layout/Box';
import { ShopifyFormatConfig } from '@/models/ShopifyFormatConfig';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { FormikHelpers, FormikValues, FormikTouched, FormikErrors, ErrorMessage } from 'formik';
import MetaFieldForm from '@/components/ui/pages/data-connectors/data-sources/shopify/MetaFieldForm';
import MetaFieldDropdown from '@/components/ui/pages/data-connectors/data-sources/shopify/MetaFieldDropdown';
import { Section, TitleBox, Title, SubTitle, CollapseButton, SubSection, FieldBox, FieldBoxLabel, InputLabel, FieldContainer, FieldFlag, HelperTextBox } from '@/components/ui/pages/data-connectors/data-sources/shopify/styles/DataAttributes.style';

const MAX_TRACK_LOCATION_INVENTORY_COUNT = 10;

type FormData = Omit<Feed, 'formatConfig'> & {
    formatConfig: ShopifyFormatConfig & {
        metaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>,
        variantMetaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>,
        customMetaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>,
        customVariantMetaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>
    }
};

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
        setErrors,
        setFieldTouched,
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
            (errors.formatConfig?.locationIds && touched.formatConfig?.locationIds)
            || (errors.formatConfig?.metaFieldNamespaceWhitelistArr && touched.formatConfig?.metaFieldNamespaceWhitelistArr)
            || (errors.formatConfig?.variantMetaFieldNamespaceWhitelistArr && touched.formatConfig?.variantMetaFieldNamespaceWhitelistArr)
            || (errors.formatConfig?.customMetaFieldNamespaceWhitelistArr && touched.formatConfig?.customMetaFieldNamespaceWhitelistArr)
            || (errors.formatConfig?.customVariantMetaFieldNamespaceWhitelistArr && touched.formatConfig?.customVariantMetaFieldNamespaceWhitelistArr)
        );

        if (hasSectionErrors && !isManuallyExpanded) {
            setManuallyExpanded(true);
        }

        return (
            <Section>
                <SubSection>
                    <TitleBox>
                        <Title>{translations.shopify!.dataAttributesLabel}</Title>
                        <CollapseButton
                            icon={'CompressOutlined'}
                            disabled={hasSectionErrors}
                            onClick={() => setManuallyExpanded(!isManuallyExpanded)}
                        />
                    </TitleBox>
                    <SubTitle>
                        {translations.shopify!.dataAttributesDescription}
                    </SubTitle>
                </SubSection>

                {
                    isManuallyExpanded
                    && <>
                        {shopify.locales && shopify.locales.length > 0
                            && <SubSection
                                shadow={true}
                                checked={values.formatConfig.useTranslation}
                            >
                                {values.streamingMode === FeedStreamingMode.WEBHOOK &&
                                    <InputLabel>
                                        {translations.shopify!.liveIndexingUseTranslationWarning}
                                    </InputLabel>
                                }
                                <FieldBox>
                                    <Checkbox
                                        id='formatConfig.useTranslation'
                                        name='formatConfig.useTranslation'
                                        checked={values.formatConfig.useTranslation}
                                        onChange={(e) => setFieldValue('formatConfig.useTranslation', e.target.checked)}
                                        disabled={!values.formatConfig.useTranslation && values.streamingMode === FeedStreamingMode.WEBHOOK}
                                    />
                                    <FieldBoxLabel>{translations.shopify!.useTranslation}</FieldBoxLabel>
                                </FieldBox>

                                {values.formatConfig.useTranslation
                                    && <>
                                        <SubSection>
                                            <InputLabel>
                                                {translations.shopify!.localeId}
                                            </InputLabel>
                                            <StandardSelect
                                                sx={{ background: theme.palette.primary.contrastText }}
                                                size='small'
                                                displayEmpty
                                                variant='outlined'
                                                name='localeId'
                                                value={values.formatConfig.localeId ?? ''}
                                                error={touched.formatConfig?.localeId && Boolean(errors?.formatConfig?.localeId ?? false)}
                                                onChange={(event: any) => setFieldValue('formatConfig.localeId', event.target.value)}
                                            >

                                                <MenuItem disabled key={0} value={''} className='empty-placeholder'>
                                                    {translations.shopify!.useTranslationSelectLabel}
                                                </MenuItem>
                                                {shopify.locales.map((locale, index) => (
                                                    <MenuItem key={index + 1} value={locale.locale}>
                                                        {locale.name}
                                                    </MenuItem>
                                                ))}
                                            </StandardSelect>
                                        </SubSection>

                                        {
                                            shopify.appInfo?.accessScopes?.includes('read_translations')
                                            && <>
                                                <SubSection
                                                    shadow={true}
                                                >
                                                    <FieldBox>
                                                        <Checkbox
                                                            id='formatConfig.translateOptions'
                                                            name='formatConfig.translateOptions'
                                                            checked={values.formatConfig.translateOptions}
                                                            onChange={(e) => setFieldValue('formatConfig.translateOptions', e.target.checked)}
                                                        />
                                                        <FieldBoxLabel>{translations.shopify!.translateOptions}</FieldBoxLabel>
                                                    </FieldBox>
                                                </SubSection>

                                                <SubSection
                                                    shadow={true}
                                                >
                                                    <FieldBox>
                                                        <Checkbox
                                                            id='formatConfig.translateMetafieldValues'
                                                            name='formatConfig.translateMetafieldValues'
                                                            checked={values.formatConfig.translateMetafieldValues}
                                                            onChange={(e) => setFieldValue('formatConfig.translateMetafieldValues', e.target.checked)}
                                                        />
                                                        <FieldBoxLabel>{translations.shopify!.translateMetafieldValues}</FieldBoxLabel>
                                                    </FieldBox>
                                                </SubSection>

                                                <SubSection
                                                    shadow={true}
                                                >
                                                    <FieldBox>
                                                        <Checkbox
                                                            id='formatConfig.translateMetaobjectValues'
                                                            name='formatConfig.translateMetaobjectValues'
                                                            checked={values.formatConfig.translateMetaobjectValues}
                                                            onChange={(e) => setFieldValue('formatConfig.translateMetaobjectValues', e.target.checked)}
                                                        />
                                                        <FieldBoxLabel>{translations.shopify!.translateMetaobjectValues}</FieldBoxLabel>
                                                    </FieldBox>
                                                </SubSection>
                                            </>
                                        }

                                        <SubSection>
                                            <TitleBox>
                                                <Box>
                                                    <Icons.AccessTimeOutlined color='error' sx={{ fontSize: '16px' }} />
                                                    <Icons.ArrowUpwardOutlined color='error' sx={{ fontSize: '16px' }} />
                                                </Box>
                                                <FieldFlag>
                                                    {translations.shopify!.highImpactOnDataSync}
                                                </FieldFlag>
                                            </TitleBox>
                                        </SubSection>
                                    </>
                                }
                            </SubSection>
                        }

                        <SubSection
                            shadow={true}
                            checked={values.formatConfig.includeMetaFields}
                        >
                            <FieldBox>
                                <Checkbox
                                    id='formatConfig.includeMetaFields'
                                    name='formatConfig.includeMetaFields'
                                    checked={values.formatConfig.includeMetaFields}
                                    onChange={(e) => {
                                        setFieldValue('formatConfig.includeMetaFields', e.target.checked);
                                        setFieldValue('formatConfig.metaFieldNamespaceWhitelistArr', e.target.checked ? [{ key: '', namespace: '' }] : []);
                                        setFieldValue('formatConfig.customMetaFieldNamespaceWhitelistArr', e.target.checked ? [{ key: '', namespace: '' }] : []);
                                    }}
                                />
                                <FieldBoxLabel>{translations.shopify!.includeMetaFields}</FieldBoxLabel>
                            </FieldBox>

                            {values.formatConfig.includeMetaFields
                                && <>
                                    <SubSection>
                                        <MetaFieldDropdown
                                            errors={errors}
                                            touched={touched}
                                            setFieldValue={setFieldValue}
                                            setErrors={setErrors}
                                            setFieldTouched={setFieldTouched}
                                            values={values}
                                            fieldName={'metaFieldNamespaceWhitelistArr'}
                                        />
                                        <MetaFieldForm
                                            errors={errors}
                                            touched={touched}
                                            setFieldValue={setFieldValue}
                                            setErrors={setErrors}
                                            setFieldTouched={setFieldTouched}
                                            values={values}
                                            fieldName={'customMetaFieldNamespaceWhitelistArr'}
                                        />
                                    </SubSection>

                                    {
                                        shopify.appInfo?.accessScopes?.includes('read_metaobjects')
                                        && <SubSection
                                            shadow={true}
                                        >
                                            <FieldBox>
                                                <Checkbox
                                                    id='formatConfig.includeMetaObjects'
                                                    name='formatConfig.includeMetaObjects'
                                                    checked={values.formatConfig.includeMetaObjects}
                                                    onChange={(e) => setFieldValue('formatConfig.includeMetaObjects', e.target.checked)}
                                                />
                                                <FieldBoxLabel>{translations.shopify!.includeMetaObjects}</FieldBoxLabel>
                                            </FieldBox>
                                        </SubSection>
                                    }

                                    <SubSection>
                                        <TitleBox>
                                            <Box>
                                                <Icons.AccessTimeOutlined color='error' sx={{ fontSize: '16px' }} />
                                                <Icons.ArrowUpwardOutlined color='error' sx={{ fontSize: '16px' }} />
                                            </Box>
                                            <FieldFlag>
                                                {translations.shopify!.highImpactOnDataSync}
                                            </FieldFlag>
                                        </TitleBox>
                                    </SubSection>
                                </>
                            }
                        </SubSection>

                        {
                            values.name === 'Catalog'
                            && <SubSection
                                shadow={true}
                                checked={values.formatConfig.includeVariantMetaFields}
                            >
                                <FieldBox>
                                    <Checkbox
                                        id='formatConfig.includeVariantMetaFields'
                                        name='formatConfig.includeVariantMetaFields'
                                        checked={values.formatConfig.includeVariantMetaFields}
                                        onChange={(e) => {
                                            setFieldValue('formatConfig.includeVariantMetaFields', e.target.checked);
                                            setFieldValue('formatConfig.variantMetaFieldNamespaceWhitelistArr', e.target.checked ? [{ key: '', namespace: '' }] : []);
                                            setFieldValue('formatConfig.customVariantMetaFieldNamespaceWhitelistArr', e.target.checked ? [{ key: '', namespace: '' }] : []);
                                        }}
                                    />
                                    <FieldBoxLabel>{translations.shopify!.includeVariantMetaFields}</FieldBoxLabel>
                                </FieldBox>

                                {values.formatConfig.includeVariantMetaFields
                                    && <>
                                        <SubSection>
                                            <MetaFieldDropdown
                                                errors={errors}
                                                touched={touched}
                                                setFieldValue={setFieldValue}
                                                setErrors={setErrors}
                                                setFieldTouched={setFieldTouched}
                                                values={values}
                                                fieldName={'variantMetaFieldNamespaceWhitelistArr'}
                                            />
                                            <MetaFieldForm
                                                errors={errors}
                                                touched={touched}
                                                setFieldValue={setFieldValue}
                                                setErrors={setErrors}
                                                setFieldTouched={setFieldTouched}
                                                values={values}
                                                fieldName={'customVariantMetaFieldNamespaceWhitelistArr'}
                                            />
                                        </SubSection>

                                        {
                                            shopify.appInfo?.accessScopes?.includes('read_metaobjects')
                                            && <SubSection
                                                shadow={true}
                                            >
                                                <FieldBox>
                                                    <Checkbox
                                                        id='formatConfig.includeVariantMetaObjects'
                                                        name='formatConfig.includeVariantMetaObjects'
                                                        checked={values.formatConfig.includeVariantMetaObjects}
                                                        onChange={(e) => setFieldValue('formatConfig.includeVariantMetaObjects', e.target.checked)}
                                                    />
                                                    <FieldBoxLabel>{translations.shopify!.includeVariantMetaObjects}</FieldBoxLabel>
                                                </FieldBox>
                                            </SubSection>
                                        }

                                        <SubSection>
                                            <TitleBox>
                                                <Box>
                                                    <Icons.AccessTimeOutlined color='error' sx={{ fontSize: '16px' }} />
                                                    <Icons.ArrowUpwardOutlined color='error' sx={{ fontSize: '16px' }} />
                                                </Box>
                                                <FieldFlag>
                                                    {translations.shopify!.highImpactOnDataSync}
                                                </FieldFlag>
                                            </TitleBox>
                                        </SubSection>
                                    </>
                                }
                            </SubSection>
                        }

                        {
                            values.name === 'Catalog' && shopify.locations && shopify.locations.length > 0
                            && <SubSection
                                shadow={true}
                                checked={values.formatConfig.useLocationContext}
                            >
                                {values.streamingMode === FeedStreamingMode.WEBHOOK &&
                                    <InputLabel>
                                        {translations.shopify!.liveIndexingUseLocationWarning}
                                    </InputLabel>
                                }
                                <FieldBox>
                                    <Checkbox
                                        id='formatConfig.useLocationContext'
                                        name='formatConfig.useLocationContext'
                                        checked={values.formatConfig.useLocationContext}
                                        onChange={(e) => setFieldValue('formatConfig.useLocationContext', e.target.checked)}
                                        disabled={!values.formatConfig.useLocationContext && values.streamingMode === FeedStreamingMode.WEBHOOK}
                                    />
                                    <FieldBoxLabel>{translations.shopify!.useLocationContext}</FieldBoxLabel>
                                </FieldBox>

                                {values.formatConfig.useLocationContext
                                    &&
                                    <>
                                        <SubSection
                                            shadow={true}
                                            sx={{ background: theme.palette.athos.custom08 }}
                                        >
                                            <FieldContainer>
                                                {shopify.locations.map((location, index) =>
                                                    <SubSection
                                                        key={index}
                                                        shadow={true}
                                                        checked={values.formatConfig.locationIds.includes(location.id)}
                                                        sx={{ margin: 0, width: '320px', cursor: 'pointer' }}
                                                        onClick={() => {

                                                            if (values.formatConfig.trackLocationInventory && values.formatConfig.locationIds.length >= MAX_TRACK_LOCATION_INVENTORY_COUNT && !values.formatConfig.locationIds.includes(location.id)) {
                                                                return;
                                                            }

                                                            const isChecked = values.formatConfig.locationIds.includes(location.id);
                                                            if (!isChecked) {
                                                                setFieldValue('formatConfig.locationIds', [...values.formatConfig.locationIds, location.id]);
                                                            }
                                                            else {
                                                                if (values.formatConfig.locationIds.length === 1) return;
                                                                setFieldValue('formatConfig.locationIds', values.formatConfig?.locationIds?.filter((id: string) => id !== location.id));
                                                            }
                                                        }}
                                                    >
                                                        <Tooltip
                                                            title={
                                                                values.formatConfig.locationIds.includes(location.id)
                                                                && values.formatConfig.locationIds.length === 1
                                                                && translations.shopify!.locationNote
                                                            }
                                                            enterDelay={1000}
                                                            placement='right'
                                                        >
                                                            <FieldBox>
                                                                <FieldBoxLabel>{location.name}</FieldBoxLabel>
                                                                <Checkbox
                                                                    id={location.name}
                                                                    name={location.name}
                                                                    checked={values.formatConfig.locationIds.includes(location.id)}
                                                                    disabled={values.formatConfig.trackLocationInventory && values.formatConfig.locationIds.length >= MAX_TRACK_LOCATION_INVENTORY_COUNT && !values.formatConfig.locationIds.includes(location.id)}
                                                                    onChange={(e) => {
                                                                        if (e.target.checked) {
                                                                            setFieldValue('formatConfig.locationIds', [...values.formatConfig.locationIds, location.id]);
                                                                        }
                                                                        else {
                                                                            if (values.formatConfig.locationIds.length === 1) return;
                                                                            setFieldValue('formatConfig.locationIds', values.formatConfig?.locationIds?.filter((id: string) => id !== location.id));
                                                                        }
                                                                    }}
                                                                />
                                                            </FieldBox>
                                                        </Tooltip>
                                                    </SubSection>
                                                )}
                                            </FieldContainer>
                                            <HelperTextBox className={touched.formatConfig?.locationIds && errors.formatConfig?.locationIds ? 'Mui-error' : undefined}>
                                                {touched.formatConfig?.locationIds && (
                                                    <ErrorMessage name='formatConfig.locationIds' />
                                                )}
                                            </HelperTextBox>
                                        </SubSection>

                                        <SubSection
                                            shadow={true}
                                            checked={values.formatConfig.trackLocationInventory}
                                        >
                                            {values.formatConfig.locationIds.length > MAX_TRACK_LOCATION_INVENTORY_COUNT &&
                                                <InputLabel>
                                                    {translations.shopify!.tractLocationInventoryDisabledWarningMessage}
                                                </InputLabel>
                                            }
                                            <FieldBox>
                                                <Checkbox
                                                    id='formatConfig.trackLocationInventory'
                                                    name='formatConfig.trackLocationInventory'
                                                    checked={values.formatConfig.trackLocationInventory}
                                                    onChange={(e) => setFieldValue('formatConfig.trackLocationInventory', e.target.checked)}
                                                    disabled={values.formatConfig.locationIds.length > MAX_TRACK_LOCATION_INVENTORY_COUNT}
                                                />
                                                <FieldBoxLabel>{translations.shopify!.trackLocationInventory}</FieldBoxLabel>
                                            </FieldBox>
                                        </SubSection>

                                        <SubSection>
                                            <TitleBox>
                                                <Box>
                                                    <Icons.AccessTimeOutlined
                                                        color={values.formatConfig.trackLocationInventory ? 'error' : 'warning'}
                                                        sx={{ fontSize: '16px' }}
                                                    />
                                                    <Icons.ArrowUpwardOutlined
                                                        color={values.formatConfig.trackLocationInventory ? 'error' : 'warning'}
                                                        sx={{ fontSize: '16px' }}
                                                    />
                                                </Box>
                                                <FieldFlag>
                                                    {values.formatConfig.trackLocationInventory
                                                        ? translations.shopify!.highImpactOnDataSync
                                                        : translations.shopify!.mediumImpactOnDataSync}
                                                </FieldFlag>
                                            </TitleBox>
                                        </SubSection>
                                    </>
                                }
                            </SubSection>
                        }
                    </>
                }
            </Section>
        );
    };

export default DataAttributes;
