import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import { UserRole } from '@/enums/user-roles';
import { setFormAction } from '@/store/csv-etl/action';
import { updateFeedAction } from '@/store/feeds/action';
import { unserializePHPObj } from '@/utils/php-serialize';
import { FeedFormatType } from '@/enums/feed-format-type';
import { CSVFormatConfig } from '@/models/CSVFormatConfig';
import { useLDClient } from 'launchdarkly-react-client-sdk';
import { FeatureFlagName } from '@/enums/feature-flag-name';
import PageForm from '@/components/ui/common/page-form/Index';
import FormActionSavebar from '@/components/ui/common/form-action-save-bar/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import ExpressSync from '@/components/ui/pages/data-connectors/data-sources/csv/ExpressSync';
import AdminSettings from '@/components/ui/pages/data-connectors/data-sources/csv/AdminSettings';
import DataSyncSchedule from '@/components/ui/pages/data-connectors/data-sources/csv/DataSyncSchedule';
import { Container } from '@/components/ui/pages/data-connectors/data-sources/csv/styles/CSVForm.style';
import { validationSchema } from '@/components/ui/pages/data-connectors/data-sources/csv/validation-schema';
import DataFeedConfiguration from '@/components/ui/pages/data-connectors/data-sources/csv/DataFeedConfiguration';
import AttributeConfigurations from '@/components/ui/pages/data-connectors/data-sources/csv/AttributeConfigurations';

type FormData = Omit<Feed, 'formatConfig'> & { formatConfig: CSVFormatConfig } & { newUsername?: string, newPassword?: string };

const CSVForm: React.FC = () => {
    const ldClient = useLDClient();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { firstFeed } = useAppSelector((state: RootState) => state.feedsState);
    const { formState } = useAppSelector((state: RootState) => state.csvEtlState);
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

            await appDispatch(updateFeedAction(firstFeed.id ?? 0, updatedFeed, translations.csv!.formActionSuccessMessage));
            appDispatch(setFormAction({ type: 'FORM_RESETED' }));
        } catch (error) {
            throw error;
        } finally {
            setIsSaving(false);
        }
    };

    const initialValues: FormData = {
        ...firstFeed,
        format: FeedFormatType.CSV,
        updateUrl: firstFeed.updateUrl ?? '',
        //Fields are renamed as newUsername and newPassword to avoid getting autofill and auto-suggestions by browser
        newUsername: firstFeed.username ?? '',
        newPassword: firstFeed.password ?? '',
        allowedIndexRetryCount: firstFeed?.allowedIndexRetryCount || 5,
        formatConfig: {
            ...parsedConfig,
            quoteCharacter: parsedConfig?.quoteCharacter ?? '"',
            delimiter: parsedConfig?.delimiter ?? ',',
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
                DiscardConfirmationTitle={translations.csv!.discardChangesDialogTitle}
                DiscardConfirmationText={translations.csv!.discardChangesDialogConfirmationText}
                DiscardConfirmationAgreeText={translations.csv!.discardChangesDialogAgreeButtonText}
                DiscardConfirmationDisagreeText={translations.csv!.discardChangesDialogDisagreeButtonText}
            >
                {({ errors, touched, values, setFieldValue, setFieldTouched }) => {
                    return (
                        <>
                            <FormActionSavebar
                                discardButtonLabel={translations.csv!.discardButtonLabel}
                                submitButtonLabel={translations.csv!.submitButtonLabel}
                                message={translations.csv!.formActionMessage}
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

export default CSVForm;
