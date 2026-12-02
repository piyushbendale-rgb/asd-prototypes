import React, { useState } from 'react';
import { UserRole } from '@/enums/user-roles';
import PageForm from '@/components/ui/common/page-form/Index';
import { SearchConfiguration } from '@/models/SearchConfigurations';
import { setFormAction } from '@/store/conversational-search/action';
import SearchConfigurationType from '@/enums/search-configuration-type';
import SearchConfigurationName from '@/enums/search-configuration-name';
import Typography from '@/components/ui/common/elements/layout/Typography';
import FormActionSavebar from '@/components/ui/common/form-action-save-bar/Index';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import { createOrUpdateMultipleSearchConfigurationsAction } from '@/store/search-configurations/action';
import SessionLimitView from '@/components/ui/pages/search-optimizations/conversational-search/SessionLimitView';
import { useTranslation, useAppDispatch, useAppSelector, RootState, useFeeds, useSearchConfigurations } from '@/store';
import { sessionLimitValidationSchema } from '@/components/ui/pages/search-optimizations/conversational-search/validation-schema';
import { TabContent, TitleSubtitleWrapper, Container } from '@/components/ui/pages/search-optimizations/conversational-search/styles/SessionLimitForm.style';

export type FormData = {
    monthlySessionLimit: number;
};

const SessionLimitForm: React.FC = () => {
    const appDispatch = useAppDispatch();
    const firstFeed = useFeeds().firstFeed;
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = useState(false);
    const { searchConfigurations } = useSearchConfigurations();
    const { formState } = useAppSelector((state: RootState) => state.conversationalSearchState);

    const currentLimit = Number(searchConfigurations?.[SearchConfigurationName.CONVERSATIONAL_SEARCH_SESSION_LIMIT]?.value ?? 0);

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            const configurations: Array<SearchConfiguration> = [
                {
                    feedId: firstFeed?.id ?? 0,
                    type: SearchConfigurationType.SEARCH,
                    name: SearchConfigurationName.CONVERSATIONAL_SEARCH_SESSION_LIMIT,
                    value: String(formData.monthlySessionLimit)
                }
            ];
            await appDispatch(createOrUpdateMultipleSearchConfigurationsAction(configurations));
            appDispatch(setFormAction({ type: 'FORM_RESETED' }));
        } catch (error) {
        } finally {
            setIsSaving(false);
        }
    };

    const initialValues: FormData = {
        monthlySessionLimit: currentLimit
    };

    return (
        <>
            <TabContent>
                <TitleSubtitleWrapper>
                    <Typography data-automationtestid='content-title'>
                        {translations.conversationalSearch!.sessionLimitTitle}
                    </Typography>
                    <Typography data-automationtestid='content-subtitle'>
                        {translations.conversationalSearch!.sessionLimitSubTitle}
                    </Typography>
                </TitleSubtitleWrapper>
            </TabContent>
            <PageForm
                enableReinitialize
                initialValues={initialValues}
                validationSchema={sessionLimitValidationSchema(translations)}
                onSubmit={handleSubmit}
                formEdited={(isChangeTracked) => {
                    appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
                }}
                DiscardConfirmationOpenDialog={formState.openDiscardDialog}
                DiscardConfirmationCancelAction={() => {
                    appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }));
                    formState?.discardDialogConfirmationResolver?.(false);
                }}
                DiscardConfirmationConfirmAction={() => {
                    appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }));
                    formState?.discardDialogConfirmationResolver?.(true);
                    appDispatch(setFormAction({ type: 'FORM_RESETED' }));
                }}
                DiscardConfirmationTitle={translations.conversationalSearch!.discardChangesDialogTitle}
                DiscardConfirmationText={translations.conversationalSearch!.discardChangesDialogConfirmationText}
                DiscardConfirmationAgreeText={translations.conversationalSearch!.discardChangesDialogAgreeButtonText}
                DiscardConfirmationDisagreeText={translations.conversationalSearch!.discardChangesDialogDisagreeButtonText}
            >
                {({ errors, values, touched, handleChange, setFieldTouched }) => {
                    return (
                        <>
                            <SecuredRoleBasedAccess orgRoles={[UserRole.ROLE_DEVELOPER]}>
                                <FormActionSavebar
                                    discardButtonLabel={translations.conversationalSearch!.createFormDiscardChangesButtonLabel}
                                    submitButtonLabel={translations.conversationalSearch!.createFormSaveChangesButtonLabel}
                                    message={translations.conversationalSearch!.createFormActionSnackbarMessage}
                                    onDiscard={() => { appDispatch(setFormAction({ type: 'OPEN_DISCARD_DIALOG' })); }}
                                    isSaving={isSaving}
                                    open={formState.edited}
                                />
                            </SecuredRoleBasedAccess>
                            <Container>
                                <SessionLimitView
                                    errors={errors}
                                    touched={touched}
                                    handleChange={handleChange}
                                    setFieldTouched={setFieldTouched}
                                    values={values}
                                />
                            </Container>
                        </>
                    );
                }}
            </PageForm>
        </>
    );
};

export default SessionLimitForm;
