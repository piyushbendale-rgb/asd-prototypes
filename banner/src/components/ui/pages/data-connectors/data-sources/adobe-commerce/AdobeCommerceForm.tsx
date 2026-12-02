import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import { UserRole } from '@/enums/user-roles';
import { updateFeedAction } from '@/store/feeds/action';
import { unserializePHPObj } from '@/utils/php-serialize';
import { FeedFormatType } from '@/enums/feed-format-type';
import { useLDClient } from 'launchdarkly-react-client-sdk';
import { FeatureFlagName } from '@/enums/feature-flag-name';
import PageForm from '@/components/ui/common/page-form/Index';
import { setFormAction } from '@/store/adobe-commerce-etl/action';
import { VersionStatus } from '@/enums/adobe-commerce-version-status';
import { AdobeCommerceFormatConfig } from '@/models/AdobeCommerceFormatConfig';
import FormActionSavebar from '@/components/ui/common/form-action-save-bar/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import LiveIndexing from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/LiveIndexing';
import StoreSettings from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/StoreSettings';
import AdminSettings from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/AdminSettings';
import ImageSettings from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/ImageSettings';
import DataAttributes from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/DataAttributes';
import ProductSettings from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/ProductSettings';
import DataSyncSchedule from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/DataSyncSchedule';
import { validationSchema } from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/validation-schema';
import { Container } from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/styles/AdobeCommerceForm.style';

type FormData = Omit<Feed, 'formatConfig'> & { formatConfig: AdobeCommerceFormatConfig };

const AdobeCommerceForm = () => {
    const ldClient = useLDClient();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { firstFeed } = useAppSelector((state: RootState) => state.feedsState);
    const { formState } = useAppSelector((state: RootState) => state.adobeCommerceEtlState);
    const [isSaving, setIsSaving] = useState(false);
    const parsedConfig: FormData['formatConfig'] = firstFeed.formatConfig && unserializePHPObj(firstFeed.formatConfig ?? '');

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            const updatedFeed: Feed = {
                ...formData,
                allowedIndexRetryCount: Number(formData.allowedIndexRetryCount) < 5 ? 5 : Number(formData.allowedIndexRetryCount),
                formatConfig: JSON.stringify({
                    ...formData.formatConfig,
                    imageTypes: formData?.formatConfig?.imageTypes?.join(',') || null,
                    groupBySourceFieldName: (formData.formatConfig.groupBySourceFieldName && formData.formatConfig.groupBySourceFieldName !== 'NONE')
                        ? formData.formatConfig.groupBySourceFieldName
                        : null,
                    personalizationAnalysisGrouping: formData?.formatConfig?.personalizationAnalysisGrouping?.length
                        ? formData.formatConfig.personalizationAnalysisGrouping
                        : null
                })
            };
            await appDispatch(updateFeedAction(firstFeed.id ?? 0, updatedFeed, translations.adobeCommerce!.formActionSuccessMessage));
            appDispatch(setFormAction({ type: 'FORM_RESETED' }));
        } catch (error) {
            throw error;
        } finally {
            setIsSaving(false);
        }
    };

    const initialValues: FormData = {
        ...firstFeed,
        format: FeedFormatType.ADOBE_COMMERCE,
        allowedIndexRetryCount: firstFeed?.allowedIndexRetryCount || 5,
        formatConfig: {
            ...parsedConfig,
            store: parsedConfig?.store || '',
            thumbWidth: parsedConfig?.thumbWidth || 250,
            thumbHeight: parsedConfig?.thumbHeight || 250,
            keepAspectRatio: parsedConfig?.keepAspectRatio ?? true,
            hierarchySeparator: parsedConfig?.hierarchySeparator || '/',
            multiValuedSeparator: parsedConfig?.multiValuedSeparator || '|',
            imageTypes: !parsedConfig?.imageTypes
                ? null
                : Array.isArray(parsedConfig.imageTypes)
                    ? parsedConfig.imageTypes
                    : (parsedConfig.imageTypes as string).split(',').map(v => v.trim()).filter(Boolean),
            extensionStatus: parsedConfig.extensionStatus || VersionStatus.NOT_CONNECTED,
            extensionVersion: parsedConfig.extensionVersion || '-',
            extensionMagentoVersion: parsedConfig.extensionMagentoVersion || '-',
            groupBySourceFieldName: parsedConfig?.groupBySourceFieldName || '',
            personalizationAnalysisGrouping: parsedConfig.personalizationAnalysisGrouping ?? []
        }
    };

    return (
        <Container>
            <PageForm
                enableReinitialize
                initialValues={initialValues}
                onSubmit={handleSubmit}
                validationSchema={() => validationSchema(translations, firstFeed.streamingMode)}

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
                DiscardConfirmationTitle={translations.adobeCommerce!.discardChangesDialogTitle}
                DiscardConfirmationText={translations.adobeCommerce!.discardChangesDialogConfirmationText}
                DiscardConfirmationAgreeText={translations.adobeCommerce!.discardChangesDialogAgreeButtonText}
                DiscardConfirmationDisagreeText={translations.adobeCommerce!.discardChangesDialogDisagreeButtonText}
            >
                {({ errors, touched, values, setFieldValue, setFieldTouched }) => {
                    return (
                        <>
                            <FormActionSavebar
                                discardButtonLabel={translations.adobeCommerce!.discardButtonLabel}
                                submitButtonLabel={translations.adobeCommerce!.submitButtonLabel}
                                message={translations.adobeCommerce!.formActionMessage}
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

                            <StoreSettings
                                setFieldValue={setFieldValue}
                                values={values}
                                errors={errors}
                                touched={touched}
                            />

                            <ProductSettings
                                setFieldValue={setFieldValue}
                                values={values}
                            />

                            <DataAttributes
                                setFieldValue={setFieldValue}
                                values={values}
                                errors={errors}
                                touched={touched}
                            />

                            <ImageSettings
                                setFieldValue={setFieldValue}
                                values={values}
                                errors={errors}
                                touched={touched}
                            />

                            <DataSyncSchedule
                                errors={errors}
                                touched={touched}
                                setFieldValue={setFieldValue}
                                setFieldTouched={setFieldTouched}
                                values={values}
                            />

                            {
                                ldClient?.variation(FeatureFlagName.FEATURE_FLAG_FEED_LIVE_INDEXING_ENABLED, false)
                                && <LiveIndexing
                                    setFieldValue={setFieldValue}
                                    values={values}
                                />
                            }
                        </>
                    );
                }}
            </PageForm>
        </Container>
    );
};

export default AdobeCommerceForm;
