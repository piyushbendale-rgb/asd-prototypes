import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import { UserRole } from '@/enums/user-roles';
import { unserializePHPObj } from '@/utils/php-serialize';
import { FeedFormatType } from '@/enums/feed-format-type';
import { FeatureFlagName } from '@/enums/feature-flag-name';
import { useLDClient } from 'launchdarkly-react-client-sdk';
import { FeedDeltaOptions } from '@/models/FeedDeltaOptions';
import PageForm from '@/components/ui/common/page-form/Index';
import { setFormAction } from '@/store/big-commerce-etl/action';
import { getFeedsAction, updateFeedAction } from '@/store/feeds/action';
import SearchConfigurationName from '@/enums/search-configuration-name';
import { BigCommerceFormatConfig } from '@/models/BigCommerceFormatConfig';
import { updateFeedDeltaOptionsAction } from '@/store/feed-delta-options/action';
import FormActionSavebar from '@/components/ui/common/form-action-save-bar/Index';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import StoreInfo from '@/components/ui/pages/data-connectors/data-sources/big-commerce/StoreInfo';
import ExpressSync from '@/components/ui/pages/data-connectors/data-sources/big-commerce/ExpressSync';
import AdminSettings from '@/components/ui/pages/data-connectors/data-sources/big-commerce/AdminSettings';
import DeltaIndexing from '@/components/ui/pages/data-connectors/data-sources/big-commerce/DeltaIndexing';
import DataAttributes from '@/components/ui/pages/data-connectors/data-sources/big-commerce/DataAttributes';
import BlogDataSource from '@/components/ui/pages/data-connectors/data-sources/big-commerce/BlogDataSource';
import { RootState, useAppDispatch, useAppSelector, useSearchConfigurations, useTranslation } from '@/store';
import DataSyncSchedule from '@/components/ui/pages/data-connectors/data-sources/big-commerce/DataSyncSchedule';
import ProductDataSource from '@/components/ui/pages/data-connectors/data-sources/big-commerce/ProductDataSource';
import { validationSchema } from '@/components/ui/pages/data-connectors/data-sources/big-commerce/validation-schema';
import { Container } from '@/components/ui/pages/data-connectors/data-sources/big-commerce/styles/BigCommerceForm.style';

type FormData = Omit<Feed, 'formatConfig'> & {
    formatConfig: BigCommerceFormatConfig & {
        metaFieldNamespaceKeyWhitelistArr: Array<{ key: string, namespace: string }>,
        variantMetaFieldNamespaceKeyWhitelistArr: Array<{ key: string, namespace: string }>
    } & Omit<FeedDeltaOptions, 'id'>
} & { newUsername?: string, newPassword?: string };

const BigCommerceForm = () => {
    const ldClient = useLDClient();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { firstFeed } = useAppSelector((state: RootState) => state.feedsState);
    const { searchConfigurations } = useSearchConfigurations();
    const { feedDeltaOptions } = useAppSelector((state: RootState) => state.feedDeltaOptionsState);
    const { formState } = useAppSelector((state: RootState) => state.bigCommerceEtlState);
    const [isSaving, setIsSaving] = useState(false);
    const isDeltaIndexingEnabled = Boolean(ldClient?.variation(FeatureFlagName.FEATURE_FLAG_FEED_DELTA_INDEXING_ENABLED, false))
        && ['1', 1, 'true'].includes(searchConfigurations?.[SearchConfigurationName.DELTA_INDEXING]?.value || 0);
    //TODO: remove unserialize logic when format config is migrated completely
    const parsedConfig: FormData['formatConfig'] = firstFeed.formatConfig && unserializePHPObj(firstFeed.formatConfig ?? '');

    const computeMetaFields = (
        namespaceField: keyof FormData['formatConfig'],
        keyField: keyof FormData['formatConfig'],
        parsedConfig: FormData['formatConfig']
    ) => {

        if (parsedConfig?.[namespaceField] && parsedConfig?.[keyField]) {
            const namespaceFieldArr = (parsedConfig[namespaceField] as string).split(',');
            const keyFieldArr = (parsedConfig[keyField] as string).split(',');

            return namespaceFieldArr.map((namespace: string, index: number) => ({
                namespace,
                key: keyFieldArr?.[index] ?? ''
            }));
        }
        return [{ namespace: '', key: '' }];
    };

    const initialValues: FormData = {
        ...firstFeed,
        format: FeedFormatType.BIG_COMMERCE,
        //Fields are renamed as newUsername and newPassword to avoid getting autofill and auto-suggestions by browser
        newUsername: firstFeed.username ?? '',
        newPassword: firstFeed.password ?? '',
        allowedIndexRetryCount: firstFeed?.allowedIndexRetryCount || 5,
        formatConfig: {
            ...parsedConfig,
            metaFieldNamespaceKeyWhitelistArr: computeMetaFields(
                'metaFieldNamespaceWhitelist', 'metaFieldKeyWhitelist', parsedConfig
            ),
            variantMetaFieldNamespaceKeyWhitelistArr: computeMetaFields(
                'variantMetaFieldNamespaceWhitelist', 'variantMetaFieldKeyWhitelist', parsedConfig
            ),
            fullReloadInterval: feedDeltaOptions?.fullReloadInterval || 1440,
            thresholdInterval: feedDeltaOptions?.thresholdInterval || 10,
            groupBySourceFieldName: parsedConfig?.groupBySourceFieldName || '',
            personalizationAnalysisGrouping: parsedConfig.personalizationAnalysisGrouping ?? []
        }
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);

            const updatedMetaFieldNamespaceKeyWhitelist = formData.formatConfig.metaFieldNamespaceKeyWhitelistArr
                ?.filter(field => field.key.length > 0 && field.namespace.length > 0);

            const updatedVariantMetaFieldNamespaceKeyWhitelist = formData.formatConfig.variantMetaFieldNamespaceKeyWhitelistArr
                ?.filter(field => field.key.length > 0 && field.namespace.length > 0);

            const {
                metaFieldNamespaceKeyWhitelistArr: _metaFieldNamespaceKeyWhitelistArr,
                variantMetaFieldNamespaceKeyWhitelistArr: _variantMetaFieldNamespaceKeyWhitelistArr,
                fullReloadInterval,
                thresholdInterval,
                ...updatedFormatConfig
            } = formData.formatConfig;

            const updatedFeed: Feed = {
                ...formData,
                username: formData.newUsername,
                password: formData.newPassword,
                allowedIndexRetryCount: Number(formData.allowedIndexRetryCount) < 5 ? 5 : Number(formData.allowedIndexRetryCount),
                formatConfig: JSON.stringify({
                    ...updatedFormatConfig,
                    metaFieldNamespaceWhitelist: updatedMetaFieldNamespaceKeyWhitelist?.map(u => u.namespace).join(',') ?? '',
                    metaFieldKeyWhitelist: updatedMetaFieldNamespaceKeyWhitelist?.map(u => u.key).join(',') ?? '',
                    variantMetaFieldNamespaceWhitelist: updatedVariantMetaFieldNamespaceKeyWhitelist?.map(u => u.namespace).join(',') ?? '',
                    variantMetaFieldKeyWhitelist: updatedVariantMetaFieldNamespaceKeyWhitelist?.map(u => u.key).join(',') ?? '',
                    imageSource: updatedFormatConfig.useStandardImageUrls ? updatedFormatConfig.imageSource : null,
                    thumbnailImageSource: updatedFormatConfig.useStandardImageUrls ? updatedFormatConfig.thumbnailImageSource : null,
                    groupBySourceFieldName: (updatedFormatConfig.groupBySourceFieldName && updatedFormatConfig.groupBySourceFieldName !== 'NONE')
                        ? updatedFormatConfig.groupBySourceFieldName
                        : null,
                    personalizationAnalysisGrouping: updatedFormatConfig?.personalizationAnalysisGrouping?.length
                        ? updatedFormatConfig.personalizationAnalysisGrouping
                        : null
                })
            };

            await appDispatch(updateFeedAction(firstFeed.id ?? 0, updatedFeed, translations.bigCommerce!.formActionSuccessMessage));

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
                validationSchema={() => validationSchema(translations, isDeltaIndexingEnabled)}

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
                DiscardConfirmationTitle={translations.bigCommerce!.discardChangesDialogTitle}
                DiscardConfirmationText={translations.bigCommerce!.discardChangesDialogConfirmationText}
                DiscardConfirmationAgreeText={translations.bigCommerce!.discardChangesDialogAgreeButtonText}
                DiscardConfirmationDisagreeText={translations.bigCommerce!.discardChangesDialogDisagreeButtonText}
            >
                {({ errors, touched, values, setFieldValue, setErrors, setFieldTouched }) => {
                    return (
                        <>

                            <FormActionSavebar
                                discardButtonLabel={translations.bigCommerce!.discardButtonLabel}
                                submitButtonLabel={translations.bigCommerce!.submitButtonLabel}
                                message={translations.bigCommerce!.formActionMessage}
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
                                    values={values}
                                    initialValues={initialValues}
                                />
                            </SecuredRoleBasedAccess>

                            <StoreInfo
                                errors={errors}
                                touched={touched}
                                setFieldValue={setFieldValue}
                                setFieldTouched={setFieldTouched}
                                values={values}
                            />

                            {
                                values.name === 'Blog'
                                && <BlogDataSource
                                    errors={errors}
                                    touched={touched}
                                    setFieldValue={setFieldValue}
                                    setFieldTouched={setFieldTouched}
                                    values={values}
                                />
                            }

                            {
                                values.name === 'Catalog'
                                && <ProductDataSource
                                    errors={errors}
                                    touched={touched}
                                    setFieldValue={setFieldValue}
                                    setFieldTouched={setFieldTouched}
                                    values={values}
                                />
                            }

                            {
                                values.name === 'Catalog'
                                && <DataAttributes
                                    errors={errors}
                                    touched={touched}
                                    setFieldValue={setFieldValue}
                                    setErrors={setErrors}
                                    setFieldTouched={setFieldTouched}
                                    values={values}
                                />
                            }

                            <DataSyncSchedule
                                errors={errors}
                                touched={touched}
                                setFieldValue={setFieldValue}
                                setFieldTouched={setFieldTouched}
                                values={values}
                            />

                            {
                                ldClient?.variation(FeatureFlagName.FEATURE_FLAG_FEED_LIVE_INDEXING_ENABLED, false)
                                && <ExpressSync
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
        </Container>
    );
};

export default BigCommerceForm;
