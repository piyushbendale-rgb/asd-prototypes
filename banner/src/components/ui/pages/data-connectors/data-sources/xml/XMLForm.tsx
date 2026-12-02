import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import { UserRole } from '@/enums/user-roles';
import { setFormAction } from '@/store/xml-etl/action';
import { updateFeedAction } from '@/store/feeds/action';
import { unserializePHPObj } from '@/utils/php-serialize';
import { FeedFormatType } from '@/enums/feed-format-type';
import { XMLFormatConfig } from '@/models/XMLFormatConfig';
import { FeatureFlagName } from '@/enums/feature-flag-name';
import { useLDClient } from 'launchdarkly-react-client-sdk';
import PageForm from '@/components/ui/common/page-form/Index';
import FormActionSavebar from '@/components/ui/common/form-action-save-bar/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import ExpressSync from '@/components/ui/pages/data-connectors/data-sources/xml/ExpressSync';
import AdminSettings from '@/components/ui/pages/data-connectors/data-sources/xml/AdminSettings';
import DataSyncSchedule from '@/components/ui/pages/data-connectors/data-sources/xml/DataSyncSchedule';
import { Container } from '@/components/ui/pages/data-connectors/data-sources/xml/styles/XMLForm.style';
import { validationSchema } from '@/components/ui/pages/data-connectors/data-sources/xml/validation-schema';
import DataFeedConfiguration from '@/components/ui/pages/data-connectors/data-sources/xml/DataFeedConfiguration';
import AttributeConfigurations from '@/components/ui/pages/data-connectors/data-sources/xml/AttributeConfigurations';

type FormData = Omit<Feed, 'formatConfig'> & { formatConfig: XMLFormatConfig } & { newUsername?: string, newPassword?: string };

const XMLForm = () => {
    const ldClient = useLDClient();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { firstFeed } = useAppSelector((state: RootState) => state.feedsState);
    const { formState } = useAppSelector((state: RootState) => state.xmlEtlState);
    const [isSaving, setIsSaving] = useState(false);
    const parsedConfig: FormData['formatConfig'] = firstFeed.formatConfig && unserializePHPObj(firstFeed.formatConfig ?? '');

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            const updatedFeed: Feed = {
                ...formData,
                username: formData.newUsername,
                password: formData.newPassword,
                allowedIndexRetryCount: Number(formData.allowedIndexRetryCount) < 5 ? 5 : Number(formData.allowedIndexRetryCount),
                formatConfig: JSON.stringify({
                    ...formData.formatConfig,
                    groupBySourceFieldName: (formData.formatConfig.groupBySourceFieldName && formData.formatConfig.groupBySourceFieldName !== 'NONE')
                        ? formData.formatConfig.groupBySourceFieldName
                        : null,
                    personalizationAnalysisGrouping: formData.formatConfig?.personalizationAnalysisGrouping?.length
                        ? formData.formatConfig?.personalizationAnalysisGrouping
                        : null
                })
            };

            await appDispatch(updateFeedAction(firstFeed.id ?? 0, updatedFeed, translations.xml!.formActionSuccessMessage));
            appDispatch(setFormAction({ type: 'FORM_RESETED' }));
        } catch (error) {
            throw error;
        } finally {
            setIsSaving(false);
        }
    };

    const initialValues: FormData = {
        ...firstFeed,
        updateUrl: firstFeed.updateUrl ?? '',
        format: FeedFormatType.XML,
        allowedIndexRetryCount: firstFeed?.allowedIndexRetryCount || 5,
        //Fields are renamed as newUsername and newPassword to avoid getting autofill and auto-suggestions by browser
        newUsername: firstFeed.username ?? '',
        newPassword: firstFeed.password ?? '',
        formatConfig: {
            ...parsedConfig,
            disableTidy: parsedConfig?.disableTidy ?? false,
            uniqueKeyFieldName: parsedConfig?.uniqueKeyFieldName ?? '',
            recordElementName: parsedConfig?.recordElementName ?? '',
            groupBySourceFieldName: parsedConfig?.groupBySourceFieldName ?? '',
            personalizationAnalysisGrouping: parsedConfig.personalizationAnalysisGrouping ?? []
        }
    };

    return (
        <Container>
            <PageForm
                enableReinitialize
                initialValues={initialValues}
                onSubmit={handleSubmit}
                validationSchema={() => validationSchema(translations)}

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
                DiscardConfirmationTitle={translations.xml!.discardChangesDialogTitle}
                DiscardConfirmationText={translations.xml!.discardChangesDialogConfirmationText}
                DiscardConfirmationAgreeText={translations.xml!.discardChangesDialogAgreeButtonText}
                DiscardConfirmationDisagreeText={translations.xml!.discardChangesDialogDisagreeButtonText}
            >
                {({ errors, touched, values, setFieldValue, setFieldTouched }) => {
                    return (
                        <>
                            <FormActionSavebar
                                discardButtonLabel={translations.xml!.discardButtonLabel}
                                submitButtonLabel={translations.xml!.submitButtonLabel}
                                message={translations.xml!.formActionMessage}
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

                            <DataFeedConfiguration
                                errors={errors}
                                touched={touched}
                                setFieldValue={setFieldValue}
                                setFieldTouched={setFieldTouched}
                                values={values}
                            />

                            <AttributeConfigurations
                                errors={errors}
                                touched={touched}
                                setFieldValue={setFieldValue}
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
                                ldClient?.variation(FeatureFlagName.FEATURE_FLAG_FEED_LIVE_INDEXING_ENABLED, false)
                                && <ExpressSync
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

export default XMLForm;
