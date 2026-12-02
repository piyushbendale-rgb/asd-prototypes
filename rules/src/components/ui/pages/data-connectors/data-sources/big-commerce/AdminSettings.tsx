import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import theme from '@/components/theme';
import Icons from '@/components/ui/common/elements/Icons';
import { useLDClient } from 'launchdarkly-react-client-sdk';
import { FeatureFlagName } from '@/enums/feature-flag-name';
import { FeedDeltaOptions } from '@/models/FeedDeltaOptions';
import Box from '@/components/ui/common/elements/layout/Box';
import SearchConfigurationName from '@/enums/search-configuration-name';
import TextField from '@/components/ui/common/elements/input/TextField';
import { BigCommerceFormatConfig } from '@/models/BigCommerceFormatConfig';
import FormControl from '@/components/ui/common/elements/form/FormControl';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { RootState, useAppSelector, useSearchConfigurations, useTranslation } from '@/store';
import { FormikHelpers, FormikValues, FormikTouched, FormikErrors, ErrorMessage } from 'formik';
import DeltaSync from '@/components/ui/pages/data-connectors/data-sources/big-commerce/DeltaSync';
import VariantSettings from '@/components/ui/pages/data-connectors/data-sources/big-commerce/VariantSettings';
import MinimumSyncPercentage from '@/components/ui/pages/data-connectors/data-sources/big-commerce/MinimumSyncPercentage';
import { feedType, standardImageSourceType } from '@/components/ui/pages/data-connectors/data-sources/big-commerce/constants';
import { Section, TitleBox, Title, CollapseButton, SubTitle, SubSection, InputLabel, FieldBox, FieldBoxLabel } from '@/components/ui/pages/data-connectors/data-sources/big-commerce/styles/AdminSettings.style';

type FormData = Omit<Feed, 'formatConfig'> & {
    formatConfig: BigCommerceFormatConfig & {
        metaFieldNamespaceKeyWhitelistArr: Array<{ key: string, namespace: string }>,
        variantMetaFieldNamespaceKeyWhitelistArr: Array<{ key: string, namespace: string }>
    } & Omit<FeedDeltaOptions, 'id'>
} & { newUsername?: string, newPassword?: string };

const AdminSettings: React.FC<
    {
        setFieldValue: FormikHelpers<FormData>['setFieldValue'],
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'],
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        values: FormikValues,
        initialValues: FormikValues;
    }
> = (
    {
        setFieldValue,
        errors,
        touched,
        values,
        initialValues
    }
) => {

        const ldClient = useLDClient();
        const { translations } = useTranslation();
        const { searchConfigurations } = useSearchConfigurations();
        const { isSiteIndexedAlready } = useAppSelector((state: RootState) => state.feedsState);
        const [isManuallyExpanded, setManuallyExpanded] = useState(!isSiteIndexedAlready);

        const hasSectionErrors = Boolean(
            (errors.formatConfig?.imageSource && touched.formatConfig?.imageSource)
            || (errors.formatConfig?.thumbnailImageSource && touched.formatConfig?.thumbnailImageSource)
            || (errors.allowedIndexRetryCount && touched.allowedIndexRetryCount)
            || (errors.formatConfig?.fullReloadInterval && touched.formatConfig?.fullReloadInterval)
            || (errors.formatConfig?.thresholdInterval && touched.formatConfig?.thresholdInterval)
        );

        if (hasSectionErrors && !isManuallyExpanded) {
            setManuallyExpanded(true);
        }

        return (
            <Section>
                <SubSection>
                    <TitleBox>
                        <Title>{translations.bigCommerce!.adminSettingsLabel}</Title>
                        <Icons.LockOutlined style={{ color: '#BF360C' }} /> {/*TODO: color not in palette */}
                        <CollapseButton
                            icon={'CompressOutlined'}
                            disabled={hasSectionErrors}
                            onClick={() => setManuallyExpanded(!isManuallyExpanded)}
                        />
                    </TitleBox>
                    <SubTitle>
                        {translations.bigCommerce!.adminSettingsDescription}
                    </SubTitle>
                </SubSection>

                {
                    isManuallyExpanded
                    && <>
                        <SubSection>
                            <InputLabel>
                                {translations.bigCommerce!.feedType}
                            </InputLabel>
                            <FormControl sx={{ width: '60%' }}>
                                <StandardSelect
                                    size='small'
                                    displayEmpty
                                    variant='outlined'
                                    name='name'
                                    value={values.name ?? feedType[0]}
                                    error={touched.name && Boolean(errors?.name ?? false)}
                                    onChange={(event: any) => setFieldValue('name', event.target.value)}
                                >
                                    {feedType.map((type: string, index: number) => (
                                        <MenuItem key={index} value={type}>
                                            {translations.bigCommerce?.[`feedType-${type}`]}
                                        </MenuItem>
                                    ))}
                                </StandardSelect>
                            </FormControl>
                        </SubSection>

                        {
                            values.name === 'Catalog'
                            && <SubSection
                                shadow={true}
                                checked={values.formatConfig.includeHexColorCodes}
                            >
                                <FieldBox>
                                    <Checkbox
                                        id='formatConfig.includeHexColorCodes'
                                        name='formatConfig.includeHexColorCodes'
                                        checked={values.formatConfig.includeHexColorCodes}
                                        onChange={(e) => setFieldValue('formatConfig.includeHexColorCodes', e.target.checked)}
                                    />
                                    <FieldBoxLabel>{translations.bigCommerce!.includeHexColorCodes}</FieldBoxLabel>
                                </FieldBox>
                            </SubSection>
                        }

                        {values.name === 'Catalog'
                            && <SubSection
                                shadow={true}
                                checked={values.formatConfig.includeModifiers}
                            >
                                <FieldBox>
                                    <Checkbox
                                        id='formatConfig.includeModifiers'
                                        name='formatConfig.includeModifiers'
                                        checked={values.formatConfig.includeModifiers}
                                        onChange={(e) => setFieldValue('formatConfig.includeModifiers', e.target.checked)}
                                    />
                                    <FieldBoxLabel>{translations.bigCommerce!.includeModifiers}</FieldBoxLabel>
                                </FieldBox>
                            </SubSection>
                        }

                        <SubSection
                            shadow={true}
                            checked={values.formatConfig.useStandardImageUrls}
                        >
                            <FieldBox>
                                <Checkbox
                                    id='formatConfig.useStandardImageUrls'
                                    name='formatConfig.useStandardImageUrls'
                                    checked={values.formatConfig.useStandardImageUrls}
                                    onChange={(e) => setFieldValue('formatConfig.useStandardImageUrls', e.target.checked)}
                                />
                                <FieldBoxLabel>{translations.bigCommerce!.enableUseStandardImageUrls}</FieldBoxLabel>
                            </FieldBox>

                            {values.formatConfig.useStandardImageUrls
                                && <FieldBox>
                                    <SubSection sx={{ width: '50%' }}>
                                        <FormControl>
                                            <InputLabel>
                                                {translations.bigCommerce!.imageSourceLabel}
                                            </InputLabel>
                                            <StandardSelect
                                                sx={{ background: theme.palette.primary.contrastText }}
                                                fullWidth
                                                size='small'
                                                displayEmpty
                                                variant='outlined'
                                                name='formatConfig.imageSource'
                                                value={values.formatConfig.imageSource ?? ''}
                                                error={touched.formatConfig?.imageSource && Boolean(errors?.formatConfig?.imageSource ?? false)}
                                                onChange={(event: any) => setFieldValue('formatConfig.imageSource', event.target.value)}
                                                helperText={<ErrorMessage name='formatConfig.imageSource' />}
                                            >
                                                <MenuItem disabled key={0} value={''} className='empty-placeholder'>
                                                    {translations.bigCommerce!.selectedImageSourceSelectLabel}
                                                </MenuItem>
                                                {standardImageSourceType.map((type: string, index: number) => (
                                                    <MenuItem key={index} value={type}>
                                                        {translations.bigCommerce?.[`standardImageSourceType-${type}`]}
                                                    </MenuItem>
                                                ))}
                                            </StandardSelect>
                                        </FormControl>
                                    </SubSection>

                                    <SubSection sx={{ width: '50%' }}>
                                        <FormControl>
                                            <InputLabel>
                                                {translations.bigCommerce!.thumbnailImageSourceLabel}
                                            </InputLabel>
                                            <StandardSelect
                                                sx={{ background: theme.palette.primary.contrastText }}
                                                fullWidth
                                                size='small'
                                                displayEmpty
                                                variant='outlined'
                                                name='formatConfig.thumbnailImageSource'
                                                value={values.formatConfig.thumbnailImageSource ?? ''}
                                                error={touched.formatConfig?.thumbnailImageSource && Boolean(errors?.formatConfig?.thumbnailImageSource ?? false)}
                                                onChange={(event: any) => setFieldValue('formatConfig.thumbnailImageSource', event.target.value)}
                                                helperText={<ErrorMessage name='formatConfig.thumbnailImageSource' />}
                                            >
                                                <MenuItem disabled key={0} value={''} className='empty-placeholder'>
                                                    {translations.bigCommerce!.selectedThumbnailImageSourceSelectLabel}
                                                </MenuItem>
                                                {standardImageSourceType.map((type: string, index: number) => (
                                                    <MenuItem key={index} value={type}>
                                                        {translations.bigCommerce?.[`standardImageSourceType-${type}`]}
                                                    </MenuItem>
                                                ))}
                                            </StandardSelect>
                                        </FormControl>
                                    </SubSection>
                                </FieldBox>
                            }
                        </SubSection>

                        <SubSection shadow={true}>
                            <SubSection sx={{ margin: '8px' }}>
                                <TitleBox>
                                    <Title>
                                        {translations.bigCommerce!.persistentCatalogPriceFieldNameLabel}
                                    </Title>
                                </TitleBox>
                                <FormControl sx={{ width: '387px' }}>
                                    <TextField
                                        size='small'
                                        id='formatConfig.persistentCatalogPriceFieldName'
                                        name='formatConfig.persistentCatalogPriceFieldName'
                                        variant='outlined'
                                        value={values.formatConfig.persistentCatalogPriceFieldName}
                                        onChange={(event) => setFieldValue('formatConfig.persistentCatalogPriceFieldName', event.target.value)}
                                        error={(errors.formatConfig?.['persistentCatalogPriceFieldName'] && touched.formatConfig?.['persistentCatalogPriceFieldName']) || false}
                                        helperText={<ErrorMessage name='formatConfig.persistentCatalogPriceFieldName' />}
                                    />
                                </FormControl>
                            </SubSection>
                        </SubSection>

                        <SubSection shadow={true}>
                            <SubSection sx={{ m: '8px' }}>
                                <InputLabel>
                                    {translations.bigCommerce!.minimumSyncPercentage}
                                </InputLabel>
                                <MinimumSyncPercentage />
                            </SubSection>
                        </SubSection>

                        <SubSection shadow={true}>
                            <SubSection sx={{ margin: '8px' }}>
                                <TitleBox>
                                    <Title>
                                        {translations.bigCommerce!.parentId}
                                    </Title>
                                </TitleBox>
                                <FormControl sx={{ width: '387px' }}>
                                    <TextField
                                        size='small'
                                        id='formatConfig.parentIdSourceFieldName'
                                        name='formatConfig.parentIdSourceFieldName'
                                        variant='outlined'
                                        value={values.formatConfig.parentIdSourceFieldName}
                                        onChange={(event) => setFieldValue('formatConfig.parentIdSourceFieldName', event.target.value)}
                                        error={(errors.formatConfig?.['parentIdSourceFieldName'] && touched.formatConfig?.['parentIdSourceFieldName']) || false}
                                        helperText={<ErrorMessage name='formatConfig.parentIdSourceFieldName' />}
                                    />
                                </FormControl>
                            </SubSection>
                        </SubSection>

                        <SubSection shadow={true}>
                            <SubSection sx={{ margin: '8px' }}>
                                <TitleBox>
                                    <Title>{translations.bigCommerce!.indexErrorLimitsLabel}</Title>
                                </TitleBox>
                                <Box>
                                    <InputLabel>
                                        {translations.bigCommerce!.maximumRetryAttempts}
                                    </InputLabel>
                                    <FormControl sx={{ width: '387px' }}>
                                        <TextField
                                            size='small'
                                            id='allowedIndexRetryCount'
                                            name='allowedIndexRetryCount'
                                            variant='outlined'
                                            value={values.allowedIndexRetryCount}
                                            onBlur={(event) => {
                                                if (Number(event.target.value) < 5) {
                                                    setFieldValue('allowedIndexRetryCount', 5);
                                                }
                                            }}
                                            onChange={(event) => setFieldValue('allowedIndexRetryCount', event.target.value)}
                                            error={(errors?.['allowedIndexRetryCount'] && touched?.['allowedIndexRetryCount']) || false}
                                            helperText={<ErrorMessage name='allowedIndexRetryCount' />}
                                        />
                                        <InputLabel>
                                            {translations.bigCommerce!.retryAttemptsLabel}
                                        </InputLabel>
                                    </FormControl>
                                </Box>
                            </SubSection>
                        </SubSection>

                        <VariantSettings
                            errors={errors}
                            touched={touched}
                            values={values}
                            initialValues={initialValues}
                            setFieldValue={setFieldValue}
                        />

                        {
                            ldClient?.variation(FeatureFlagName.FEATURE_FLAG_FEED_DELTA_INDEXING_ENABLED, false)
                            && ['1', 1, 'true'].includes(searchConfigurations?.[SearchConfigurationName.DELTA_INDEXING]?.value || 0)
                            && <DeltaSync
                                setFieldValue={setFieldValue}
                                errors={errors}
                                touched={touched}
                                values={values}
                            />
                        }
                    </>
                }
            </Section>
        );
    };

export default AdminSettings;
