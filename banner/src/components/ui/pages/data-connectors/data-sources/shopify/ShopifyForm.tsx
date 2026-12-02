import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import { UserRole } from '@/enums/user-roles';
import { unserializePHPObj } from '@/utils/php-serialize';
import { FeedFormatType } from '@/enums/feed-format-type';
import { setFormAction } from '@/store/shopify-etl/action';
import { useLDClient } from 'launchdarkly-react-client-sdk';
import { FeatureFlagName } from '@/enums/feature-flag-name';
import { FeedDeltaOptions } from '@/models/FeedDeltaOptions';
import PageForm from '@/components/ui/common/page-form/Index';
import { ShopifyFormatConfig } from '@/models/ShopifyFormatConfig';
import SearchConfigurationName from '@/enums/search-configuration-name';
import { getFeedsAction, updateFeedAction } from '@/store/feeds/action';
import { updateFeedDeltaOptionsAction } from '@/store/feed-delta-options/action';
import FormActionSavebar from '@/components/ui/common/form-action-save-bar/Index';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import StoreInfo from '@/components/ui/pages/data-connectors/data-sources/shopify/StoreInfo';
import LiveIndexing from '@/components/ui/pages/data-connectors/data-sources/shopify/LiveIndexing';
import AdminSettings from '@/components/ui/pages/data-connectors/data-sources/shopify/AdminSettings';
import DeltaIndexing from '@/components/ui/pages/data-connectors/data-sources/shopify/DeltaIndexing';
import DataAttributes from '@/components/ui/pages/data-connectors/data-sources/shopify/DataAttributes';
import BlogDataSource from '@/components/ui/pages/data-connectors/data-sources/shopify/BlogDataSource';
import StoreDataAccess from '@/components/ui/pages/data-connectors/data-sources/shopify/StoreDataAccess';
import DataSyncSchedule from '@/components/ui/pages/data-connectors/data-sources/shopify/DataSyncSchedule';
import { RootState, useAppDispatch, useAppSelector, useSearchConfigurations, useTranslation } from '@/store';
import ProductDataSource from '@/components/ui/pages/data-connectors/data-sources/shopify/ProductDataSource';
import { Container } from '@/components/ui/pages/data-connectors/data-sources/shopify/styles/ShopifyForm.style';
import { validationSchema } from '@/components/ui/pages/data-connectors/data-sources/shopify/validation-schema';

type FormData = Omit<Feed, 'formatConfig'> & {
    formatConfig: ShopifyFormatConfig & {
        metaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>,
        variantMetaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>,
        customMetaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>,
        customVariantMetaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>
    } & Omit<FeedDeltaOptions, 'id'>
};

const ShopifyForm = () => {
    const ldClient = useLDClient();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { firstFeed } = useAppSelector((state: RootState) => state.feedsState);
    const { searchConfigurations } = useSearchConfigurations();
    const { feedDeltaOptions } = useAppSelector((state: RootState) => state.feedDeltaOptionsState);
    const { formState } = useAppSelector((state: RootState) => state.shopifyEtlState); const [isSaving, setIsSaving] = useState(false);
    const { metaFieldOptions, variantMetaFieldOption, blogs, locations } = useAppSelector((state: RootState) => state.shopifyEtlState);
    const isDeltaIndexingEnabled = Boolean(ldClient?.variation(FeatureFlagName.FEATURE_FLAG_FEED_DELTA_INDEXING_ENABLED, false))
        && ['1', 1, 'true'].includes(searchConfigurations?.[SearchConfigurationName.DELTA_INDEXING]?.value || 0);

    //TODO: remove unserialize logic when format config is migrated completely
    const parsedConfig: FormData['formatConfig'] = firstFeed.formatConfig && unserializePHPObj(firstFeed.formatConfig ?? '');

    const initialValues: FormData = {
        ...firstFeed,
        format: FeedFormatType.SHOPIFY,
        allowedIndexRetryCount: firstFeed?.allowedIndexRetryCount || 5,
        formatConfig: {
            ...parsedConfig,
            metaFieldNamespaceWhitelistArr: parsedConfig?.metaFieldNamespaceWhitelist ?
                parsedConfig?.metaFieldNamespaceWhitelist.split(',')
                    .map((field: string) => ({ namespace: field.split('.')[0], key: field.split('.')[1] }))
                    .filter(field => metaFieldOptions.some(option => option.id === `${field.namespace}.${field.key}`))
                : parsedConfig.includeMetaFields ? [{ key: '', namespace: '' }] : [],
            customMetaFieldNamespaceWhitelistArr: parsedConfig?.metaFieldNamespaceWhitelist ?
                parsedConfig?.metaFieldNamespaceWhitelist.split(',')
                    .map((field: string) => ({ namespace: field.split('.')[0], key: field.split('.')[1] }))
                    .filter(field => !metaFieldOptions.some(option => option.id === `${field.namespace}.${field.key}`))
                : parsedConfig.includeMetaFields ? [{ key: '', namespace: '' }] : [],
            variantMetaFieldNamespaceWhitelistArr: parsedConfig?.variantMetaFieldNamespaceWhitelist ?
                parsedConfig?.variantMetaFieldNamespaceWhitelist.split(',')
                    .map((field: string) => ({ namespace: field.split('.')[0], key: field.split('.')[1] }))
                    .filter(field => variantMetaFieldOption.some(option => option.id === `${field.namespace}.${field.key}`))
                : parsedConfig.includeVariantMetaFields ? [{ key: '', namespace: '' }] : [],
            customVariantMetaFieldNamespaceWhitelistArr: parsedConfig?.variantMetaFieldNamespaceWhitelist ?
                parsedConfig?.variantMetaFieldNamespaceWhitelist.split(',')
                    .map((field: string) => ({ namespace: field.split('.')[0], key: field.split('.')[1] }))
                    .filter(field => !variantMetaFieldOption.some(option => option.id === `${field.namespace}.${field.key}`))
                : parsedConfig.includeVariantMetaFields ? [{ key: '', namespace: '' }] : [],
            fullReloadInterval: feedDeltaOptions?.fullReloadInterval || 1440,
            thresholdInterval: feedDeltaOptions?.thresholdInterval || 10,
            groupBySourceFieldName: parsedConfig?.groupBySourceFieldName || '',
            personalizationAnalysisGrouping: parsedConfig.personalizationAnalysisGrouping ?? []
        }
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            const updatedMetaFieldNamespaceWhitelist = [
                ...formData.formatConfig.metaFieldNamespaceWhitelistArr,
                ...formData.formatConfig.customMetaFieldNamespaceWhitelistArr,
            ]
                ?.filter(field => field.key.length > 0 && field.namespace.length > 0)
                ?.map(field => `${field.namespace}.${field.key}`);

            const updatedVariantMetaFieldNamespaceWhitelist = [
                ...formData.formatConfig.variantMetaFieldNamespaceWhitelistArr,
                ...formData.formatConfig.customVariantMetaFieldNamespaceWhitelistArr,
            ]
                ?.filter(field => field.key.length > 0 && field.namespace.length > 0)
                ?.map(field => `${field.namespace}.${field.key}`);

            const {
                metaFieldNamespaceWhitelistArr: _metaFieldNamespaceWhitelistArr,
                customMetaFieldNamespaceWhitelistArr: _customMetaFieldNamespaceWhitelistArr,
                variantMetaFieldNamespaceWhitelistArr: _variantMetaFieldNamespaceWhitelistArr,
                customVariantMetaFieldNamespaceWhitelistArr: _customVariantMetaFieldNamespaceWhitelistArr,
                fullReloadInterval,
                thresholdInterval,
                ...updatedFormatConfig
            } = formData.formatConfig;

            const updatedFeed: Feed = {
                ...formData,
                allowedIndexRetryCount: Number(formData.allowedIndexRetryCount) < 5 ? 5 : Number(formData.allowedIndexRetryCount),
                formatConfig: JSON.stringify({
                    ...updatedFormatConfig,
                    metaFieldNamespaceWhitelist: updatedMetaFieldNamespaceWhitelist?.join(','),
                    variantMetaFieldNamespaceWhitelist: updatedVariantMetaFieldNamespaceWhitelist?.join(','),
                    groupBySourceFieldName: (updatedFormatConfig.groupBySourceFieldName && updatedFormatConfig.groupBySourceFieldName !== 'NONE')
                        ? updatedFormatConfig.groupBySourceFieldName
                        : null,
                    personalizationAnalysisGrouping: updatedFormatConfig?.personalizationAnalysisGrouping?.length
                        ? updatedFormatConfig?.personalizationAnalysisGrouping
                        : null
                })
            };

            await appDispatch(updateFeedAction(firstFeed.id ?? 0, updatedFeed, translations.shopify!.formActionSuccessMessage));

            const updatedFullReloadInterval = Number(fullReloadInterval);
            const updatedThresholdInterval = Number(thresholdInterval);

            const hasFeedDeltaOptionsChanged = feedDeltaOptions?.fullReloadInterval !== updatedFullReloadInterval
                || feedDeltaOptions?.thresholdInterval !== updatedThresholdInterval;

            if (
                hasFeedDeltaOptionsChanged &&
                ldClient?.variation(FeatureFlagName.FEATURE_FLAG_FEED_DELTA_INDEXING_ENABLED, false)
            ) {
                await appDispatch(updateFeedDeltaOptionsAction({
                    fullReloadInterval: updatedFullReloadInterval,
                    thresholdInterval: updatedThresholdInterval
                }));
            }

            appDispatch(setFormAction({ type: 'FORM_RESETED' }));
        } catch (error) {
            await appDispatch(getFeedsAction());
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <Container>
            <PageForm
                enableReinitialize
                initialValues={initialValues}
                onSubmit={handleSubmit}
                validationSchema={() => validationSchema(translations, (blogs?.length ?? 0) > 0, (locations?.length ?? 0) > 0, isDeltaIndexingEnabled)}

                formEdited={(isChangeTracked) => {
                    appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
                }}
                DiscardConfirmationOpenDialog={formState.openDiscardDialog}
                DiscardConfirmationCancelAction={() => {
                    appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }));
                }}
                DiscardConfirmationConfirmAction={() => {
                    appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }));
                    appDispatch(setFormAction({ type: 'FORM_RESETED' }));
                }}
                DiscardConfirmationTitle={translations.shopify!.discardChangesDialogTitle}
                DiscardConfirmationText={translations.shopify!.discardChangesDialogConfirmationText}
                DiscardConfirmationAgreeText={translations.shopify!.discardChangesDialogAgreeButtonText}
                DiscardConfirmationDisagreeText={translations.shopify!.discardChangesDialogDisagreeButtonText}
            >
                {({ errors, touched, values, setFieldValue, setFieldTouched, setErrors, setValues }) => {
                    return (
                        <>
                            <FormActionSavebar
                                discardButtonLabel={translations.shopify!.discardButtonLabel}
                                submitButtonLabel={translations.shopify!.submitButtonLabel}
                                message={translations.shopify!.formActionMessage}
                                onDiscard={() => { appDispatch(setFormAction({ type: 'OPEN_DISCARD_DIALOG' })); }}
                                isSaving={isSaving}
                                open={formState.edited}
                            />

                            <SecuredRoleBasedAccess orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}>
                                <AdminSettings
                                    errors={errors}
                                    touched={touched}
                                    setFieldValue={setFieldValue}
                                    setFieldTouched={setFieldTouched}
                                    setValues={setValues}
                                    values={values}
                                    initialValues={initialValues}
                                />
                            </SecuredRoleBasedAccess>

                            <StoreInfo
                                errors={errors}
                                touched={touched}
                                setFieldValue={setFieldValue}
                                values={values}
                            />

                            <StoreDataAccess
                                values={values}
                            />

                            {/* TODO: Use FeedNameType enum */}
                            {values.name === 'Blog'
                                && <BlogDataSource
                                    setFieldValue={setFieldValue}
                                    values={values}
                                    errors={errors}
                                    touched={touched}
                                />
                            }

                            {/* TODO: Use FeedNameType enum */}
                            {values.name === 'Catalog'
                                && <ProductDataSource
                                    errors={errors}
                                    touched={touched}
                                    setFieldValue={setFieldValue}
                                    setFieldTouched={setFieldTouched}
                                    values={values}
                                />
                            }

                            <DataAttributes
                                errors={errors}
                                touched={touched}
                                setFieldValue={setFieldValue}
                                setErrors={setErrors}
                                setFieldTouched={setFieldTouched}
                                values={values}
                            />

                            <DataSyncSchedule
                                errors={errors}
                                touched={touched}
                                setFieldValue={setFieldValue}
                                setFieldTouched={setFieldTouched}
                                values={values}
                            />

                            {
                                values.name === 'Catalog'
                                && ldClient?.variation(FeatureFlagName.FEATURE_FLAG_FEED_LIVE_INDEXING_ENABLED, false)
                                && <LiveIndexing
                                    errors={errors}
                                    touched={touched}
                                    setFieldValue={setFieldValue}
                                    setFieldTouched={setFieldTouched}
                                    values={values}
                                />
                            }

                            {
                                ldClient?.variation(FeatureFlagName.FEATURE_FLAG_FEED_DELTA_INDEXING_ENABLED, false)
                                && <DeltaIndexing />
                            }
                        </>
                    );
                }}
            </PageForm>
        </Container >
    );
};

export default ShopifyForm;
