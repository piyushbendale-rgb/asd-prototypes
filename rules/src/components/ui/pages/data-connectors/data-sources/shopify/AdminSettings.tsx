import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import theme from '@/components/theme';
import { FormControl } from '@mui/material';
import Icons from '@/components/ui/common/elements/Icons';
import { FeatureFlagName } from '@/enums/feature-flag-name';
import { useLDClient } from 'launchdarkly-react-client-sdk';
import Box from '@/components/ui/common/elements/layout/Box';
import { FeedDeltaOptions } from '@/models/FeedDeltaOptions';
import { ShopifyFormatConfig } from '@/models/ShopifyFormatConfig';
import TextField from '@/components/ui/common/elements/input/TextField';
import SearchConfigurationName from '@/enums/search-configuration-name';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { RootState, useAppSelector, useSearchConfigurations, useTranslation } from '@/store';
import DeltaSync from '@/components/ui/pages/data-connectors/data-sources/shopify/DeltaSync';
import { feedType } from '@/components/ui/pages/data-connectors/data-sources/shopify/constants';
import { FormikHelpers, FormikValues, FormikTouched, FormikErrors, ErrorMessage } from 'formik';
import VariantSettings from '@/components/ui/pages/data-connectors/data-sources/shopify/VariantSettings';
import MinimumSyncPercentage from '@/components/ui/pages/data-connectors/data-sources/shopify/MinimumSyncPercentage';
import { InnerWrapper, HelperText, SubSectionSwatch, Section, TitleBox, Title, CollapseButton, SubTitle, SubSection, InputLabel, FieldBox, FieldBoxLabel } from '@/components/ui/pages/data-connectors/data-sources/shopify/styles/AdminSettings.style';

type FormData = Omit<Feed, 'formatConfig'> & {
    formatConfig: ShopifyFormatConfig & {
        metaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>,
        variantMetaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>,
        customMetaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>,
        customVariantMetaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>
    } & Omit<FeedDeltaOptions, 'id'>
};

const AdminSettings: React.FC<
    {
        setFieldValue: FormikHelpers<FormData>['setFieldValue'],
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'],
        setValues: FormikHelpers<FormData>['setValues'],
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
        setValues,
        initialValues
    }
) => {

        const ldClient = useLDClient();
        const { translations } = useTranslation();
        const { searchConfigurations } = useSearchConfigurations();
        const { isSiteIndexedAlready } = useAppSelector((state: RootState) => state.feedsState);
        const [isManuallyExpanded, setManuallyExpanded] = useState(!isSiteIndexedAlready);
        const hasSectionErrors = Boolean(
            (errors.name && touched.name)
            || (errors.formatConfig?.pageSize && touched.formatConfig?.pageSize)
            || (errors.formatConfig?.excludeColumnList && touched.formatConfig?.excludeColumnList)
            || (errors.allowedIndexRetryCount && touched.allowedIndexRetryCount)
            || (errors.formatConfig?.convertMetafieldListValues && touched.formatConfig?.convertMetafieldListValues)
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
                        <Title>{translations.shopify!.adminSettingsLabel}</Title>
                        <Icons.LockOutlined style={{ color: '#BF360C' }} /> {/*TODO: color not in palette */}
                        <CollapseButton
                            icon={'CompressOutlined'}
                            disabled={hasSectionErrors}
                            onClick={() => setManuallyExpanded(!isManuallyExpanded)}
                        />
                    </TitleBox>
                    <SubTitle>
                        {translations.shopify!.adminSettingsDescription}
                    </SubTitle>
                </SubSection>

                {
                    isManuallyExpanded
                    && <>
                        <SubSection>
                            <InputLabel>
                                {translations.shopify!.feedType}
                                <span> *</span>
                            </InputLabel>
                            <FormControl sx={{ width: '387px' }}>
                                <StandardSelect
                                    size='small'
                                    displayEmpty
                                    variant='outlined'
                                    name='name'
                                    value={values.name ?? feedType[0]}
                                    error={touched.name && Boolean(errors?.name ?? false)}
                                    helperText={<ErrorMessage name='name' />}
                                    onChange={(event: any) => {
                                        const name = event.target.value;
                                        setValues((prevValues) => ({
                                            ...prevValues,
                                            name,
                                            formatConfig: {
                                                ...prevValues.formatConfig,
                                                includeMetaFields: false,
                                                includeVariantMetaFields: false,
                                            },
                                        }));
                                    }}
                                >
                                    {feedType.map((type: string, index: number) => (
                                        <MenuItem key={index} value={type}>
                                            {translations.shopify?.[`feedType-${type}`]}
                                        </MenuItem>
                                    ))}
                                </StandardSelect>
                            </FormControl>
                        </SubSection>

                        <SubSection sx={{ m: 0, p: '8px 20px', borderBottom: `1px solid ${theme.palette.athos.custom07}` }}>
                            <InputLabel>
                                {translations.shopify!.pageSize} &nbsp;
                                <Tooltip
                                    sx={{ width: '16px' }}
                                    title={'page size must be 250 or lower'}
                                    placement='top-end'
                                >
                                    <Icons.HelpOutline />
                                </Tooltip>
                            </InputLabel>
                            <FormControl sx={{ width: '387px' }}>
                                <TextField
                                    size='small'
                                    id='formatConfig.pageSize'
                                    name='formatConfig.pageSize'
                                    variant='outlined'
                                    value={values.formatConfig.pageSize}
                                    onChange={(event) => setFieldValue('formatConfig.pageSize', event.target.value)}
                                    error={(errors.formatConfig?.pageSize && touched.formatConfig?.pageSize) || false}
                                    helperText={<ErrorMessage name='formatConfig.pageSize' />}
                                />
                            </FormControl>
                        </SubSection>

                        {
                            values.name === 'Catalog' &&
                            <SubSection sx={{ m: 0 }}>
                                <InnerWrapper>
                                    <InputLabel>
                                        {translations.shopify!.excludeColumnListValues} &nbsp;
                                        <Tooltip
                                            sx={{ width: '16px' }}
                                            title={translations.shopify!.excludeColumnListValuesTooltip}
                                            placement='top-end'
                                        >
                                            <Icons.HelpOutline />
                                        </Tooltip>
                                    </InputLabel>
                                    <FormControl sx={{ width: '387px' }}>
                                        <TextField
                                            size='small'
                                            id='formatConfig.excludeColumnList'
                                            name='formatConfig.excludeColumnList'
                                            variant='outlined'
                                            value={values.formatConfig.excludeColumnList ?? ''}
                                            onChange={(event) => setFieldValue('formatConfig.excludeColumnList', event.target.value)}
                                            error={(errors.formatConfig?.excludeColumnList && touched.formatConfig?.excludeColumnList) || false}
                                            helperText={<ErrorMessage name='formatConfig.excludeColumnList' />}
                                        />
                                    </FormControl>
                                </InnerWrapper>
                            </SubSection>
                        }
                        <SubSection
                            shadow={true}
                            checked={values.formatConfig.convertMetafieldListValues}
                        >
                            <FieldBox>
                                <Checkbox
                                    id='formatConfig.convertMetafieldListValues'
                                    name='formatConfig.convertMetafieldListValues'
                                    checked={values.formatConfig.convertMetafieldListValues}
                                    onChange={(e) => setFieldValue('formatConfig.convertMetafieldListValues', e.target.checked)}
                                />
                                <FieldBoxLabel>{translations.shopify!.convertMetafieldListValues}</FieldBoxLabel>
                            </FieldBox>
                        </SubSection>
                        {values.formatConfig.includeMetaFields
                            && <SubSection
                                shadow={true}
                                checked={values.formatConfig.includeMediaImageFile}
                            >
                                <FieldBox>
                                    <Checkbox
                                        id='formatConfig.includeMediaImageFile'
                                        name='formatConfig.includeMediaImageFile'
                                        checked={values.formatConfig.includeMediaImageFile}
                                        onChange={(e) => setFieldValue('formatConfig.includeMediaImageFile', e.target.checked)}
                                    />
                                    <FieldBoxLabel>{translations.shopify!.includeMediaImageFile}</FieldBoxLabel>
                                </FieldBox>
                            </SubSection>}

                        <SubSection shadow={true}>
                            <SubSection sx={{ margin: '8px' }}>
                                <TitleBox>
                                    <Title>
                                        {translations.shopify!.minimumSyncPercentage}
                                    </Title>
                                </TitleBox>
                                <MinimumSyncPercentage />
                            </SubSection>
                        </SubSection>

                        {
                            ldClient?.variation(FeatureFlagName.FEATURE_FLAG_FEED_DELTA_INDEXING_ENABLED, false)
                            && (['1', 1, 'true'].includes(searchConfigurations?.[SearchConfigurationName.DELTA_INDEXING]?.value || 0))
                            && <DeltaSync
                                setFieldValue={setFieldValue}
                                errors={errors}
                                touched={touched}
                                values={values}
                            />
                        }

                        {
                            values.name === 'Catalog' &&
                            <>
                                <SubSection shadow={true}>
                                    <SubSectionSwatch>
                                        <TitleBox>
                                            <Title>
                                                {translations.shopify!.swatchConfigurations}
                                            </Title>
                                        </TitleBox>
                                    </SubSectionSwatch>
                                    <SubSection sx={{ m: '8px 6px' }}>
                                        <FieldBox sx={{ gap: '16px' }}>
                                            <Box sx={{ width: '387px' }}>
                                                <InputLabel>
                                                    {translations.shopify!.swatchOptionSourceFieldNames}
                                                </InputLabel>
                                                <FormControl sx={{ width: '100%', mb: '42px' }}>
                                                    <TextField
                                                        size='small'
                                                        id='formatConfig.swatchOptionSourceFieldNames'
                                                        name='formatConfig.swatchOptionSourceFieldNames'
                                                        variant='outlined'
                                                        value={values.formatConfig.swatchOptionSourceFieldNames}
                                                        onChange={(event) => setFieldValue('formatConfig.swatchOptionSourceFieldNames', event.target.value)}
                                                        error={(errors.formatConfig?.swatchOptionSourceFieldNames && touched.formatConfig?.swatchOptionSourceFieldNames) || false}
                                                        helperText={<ErrorMessage name='formatConfig.swatchOptionSourceFieldNames' />}
                                                    />
                                                </FormControl>
                                            </Box>
                                            <Box sx={{ width: '387px' }}>
                                                <InputLabel>
                                                    {translations.shopify!.swatchFieldNames}
                                                </InputLabel>
                                                <FormControl sx={{ width: '100%' }}>
                                                    <TextField
                                                        size='small'
                                                        id='formatConfig.swatchFieldNames'
                                                        name='formatConfig.swatchFieldNames'
                                                        variant='outlined'
                                                        value={values.formatConfig.swatchFieldNames}
                                                        onChange={(event) => setFieldValue('formatConfig.swatchFieldNames', event.target.value)}
                                                        error={(errors.formatConfig?.swatchFieldNames && touched.formatConfig?.swatchFieldNames) || false}
                                                        helperText={<ErrorMessage name='formatConfig.swatchFieldNames' />}
                                                        placeholder={translations.shopify!.swatchFieldNamesPlaceholder}
                                                    />
                                                    <HelperText>{translations.shopify!.swatchFieldNamesHelperText}</HelperText>
                                                </FormControl>
                                            </Box>
                                        </FieldBox>
                                    </SubSection>
                                </SubSection>

                                <SubSection shadow={true}>
                                    <SubSection sx={{ margin: '8px' }}>
                                        <TitleBox>
                                            <Title>
                                                {translations.shopify!.variantSummaryAdditionalFields}
                                            </Title>
                                        </TitleBox>
                                        <FormControl sx={{ width: '387px' }}>
                                            <TextField
                                                size='small'
                                                id='formatConfig.variantSummaryAdditionalFields'
                                                name='formatConfig.variantSummaryAdditionalFields'
                                                variant='outlined'
                                                value={values.formatConfig.variantSummaryAdditionalFields}
                                                onChange={(event) => setFieldValue('formatConfig.variantSummaryAdditionalFields', event.target.value)}
                                                error={(errors.formatConfig?.variantSummaryAdditionalFields && touched.formatConfig?.variantSummaryAdditionalFields) || false}
                                                helperText={<ErrorMessage name='formatConfig.variantSummaryAdditionalFields' />}
                                                placeholder={translations.shopify!.variantSummaryAdditionalFieldsPlaceholder}
                                            />
                                            <HelperText>{translations.shopify!.variantSummaryAdditionalFieldsHelperText}</HelperText>
                                        </FormControl>
                                    </SubSection>
                                </SubSection>

                                <SubSection shadow={true}>
                                    <SubSection sx={{ margin: '8px' }}>
                                        <TitleBox>
                                            <Title>
                                                {translations.shopify!.filterTags}
                                            </Title>
                                        </TitleBox>
                                        <FormControl sx={{ width: '387px' }}>
                                            <TextField
                                                size='small'
                                                id='formatConfig.filterTags'
                                                name='formatConfig.filterTags'
                                                variant='outlined'
                                                value={values.formatConfig.filterTags}
                                                onChange={(event) => setFieldValue('formatConfig.filterTags', event.target.value)}
                                                error={(errors.formatConfig?.filterTags && touched.formatConfig?.filterTags) || false}
                                                helperText={<ErrorMessage name='formatConfig.filterTags' />}
                                            />
                                        </FormControl>
                                    </SubSection>
                                </SubSection>
                            </>
                        }

                        <SubSection shadow={true}>
                            <SubSection sx={{ margin: '8px' }}>
                                <TitleBox>
                                    <Title>
                                        {translations.shopify!.parentId}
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
                                    <Title>{translations.shopify!.indexErrorLimitsLabel}</Title>
                                </TitleBox>
                                <Box>
                                    <InputLabel>
                                        {translations.shopify!.maximumRetryAttempts}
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
                                            {translations.shopify!.retryAttemptsLabel}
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
                    </>
                }
            </Section>
        );
    };

export default AdminSettings;
