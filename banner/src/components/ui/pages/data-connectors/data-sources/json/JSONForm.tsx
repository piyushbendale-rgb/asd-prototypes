import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import { UserRole } from '@/enums/user-roles';
import { setFormAction } from '@/store/json-etl/action';
import { updateFeedAction } from '@/store/feeds/action';
import { unserializePHPObj } from '@/utils/php-serialize';
import { FeedFormatType } from '@/enums/feed-format-type';
import { FeatureFlagName } from '@/enums/feature-flag-name';
import { useLDClient } from 'launchdarkly-react-client-sdk';
import { JSONFormatConfig } from '@/models/JSONFormatConfig';
import PageForm from '@/components/ui/common/page-form/Index';
import FormActionSavebar from '@/components/ui/common/form-action-save-bar/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import ExpressSync from '@/components/ui/pages/data-connectors/data-sources/json/ExpressSync';
import AdminSettings from '@/components/ui/pages/data-connectors/data-sources/json/AdminSettings';
import DataSyncSchedule from '@/components/ui/pages/data-connectors/data-sources/json/DataSyncSchedule';
import { Container } from '@/components/ui/pages/data-connectors/data-sources/json/styles/JSONForm.style';
import { validationSchema } from '@/components/ui/pages/data-connectors/data-sources/json/validation-schema';
import DataFeedConfiguration from '@/components/ui/pages/data-connectors/data-sources/json/DataFeedConfiguration';
import AttributeConfigurations from '@/components/ui/pages/data-connectors/data-sources/json/AttributeConfigurations';

type FormData = Omit<Feed, 'formatConfig'> & { formatConfig: JSONFormatConfig } & { newUsername?: string, newPassword?: string };

const JSONForm = () => {
    const ldClient = useLDClient();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { firstFeed } = useAppSelector((state: RootState) => state.feedsState);
    const { formState } = useAppSelector((state: RootState) => state.jsonEtlState);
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
                    personalizationAnalysisGrouping: formData?.formatConfig?.personalizationAnalysisGrouping?.length
                        ? formData.formatConfig.personalizationAnalysisGrouping
                        : null
                })
            };

            await appDispatch(updateFeedAction(firstFeed.id ?? 0, updatedFeed, translations.json!.formActionSuccessMessage));
            appDispatch(setFormAction({ type: 'FORM_RESETED' }));
        } catch (error) {
            throw error;
        } finally {
            setIsSaving(false);
        }
    };

    const initialValues: FormData = {
        ...firstFeed,
        format: FeedFormatType.JSON,
        //Fields are renamed as newUsername and newPassword to avoid getting autofill and auto-suggestions by browser
        newUsername: firstFeed.username ?? '',
        newPassword: firstFeed.password ?? '',
        allowedIndexRetryCount: firstFeed?.allowedIndexRetryCount || 5,
        formatConfig: {
            ...parsedConfig,
            includesIdKey: parsedConfig?.includesIdKey ?? false,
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
                DiscardConfirmationTitle={translations.json!.discardChangesDialogTitle}
                DiscardConfirmationText={translations.json!.discardChangesDialogConfirmationText}
                DiscardConfirmationAgreeText={translations.json!.discardChangesDialogAgreeButtonText}
                DiscardConfirmationDisagreeText={translations.json!.discardChangesDialogDisagreeButtonText}
            >
                {({ errors, touched, values, setFieldValue, setFieldTouched }) => {
                    return (
                        <>
                            <FormActionSavebar
                                discardButtonLabel={translations.json!.discardButtonLabel}
                                submitButtonLabel={translations.json!.submitButtonLabel}
                                message={translations.json!.formActionMessage}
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
                                setFieldValue={setFieldValue}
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

export default JSONForm;
