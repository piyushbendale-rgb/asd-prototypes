import React, { useState } from 'react';
import { UserRole } from '@/enums/user-roles';
import PageForm from '@/components/ui/common/page-form/Index';
import CommunicationTone from '@/enums/communication-tone-type';
import { SearchConfiguration } from '@/models/SearchConfigurations';
import { ConversationalSearch } from '@/models/ConversationalSearch';
import SearchConfigurationType from '@/enums/search-configuration-type';
import SearchConfigurationName from '@/enums/search-configuration-name';
import FormActionSavebar from '@/components/ui/common/form-action-save-bar/Index';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import { useTranslation, useAppDispatch, useAppSelector, RootState, useFeeds } from '@/store';
import { createOrUpdateMultipleSearchConfigurationsAction } from '@/store/search-configurations/action';
import { validationSchema } from '@/components/ui/pages/search-optimizations/conversational-search/validation-schema';
import { Container } from '@/components/ui/pages/search-optimizations/conversational-search/styles/ConfigurationsForm.style';
import ConversationalFieldMessage from '@/components/ui/pages/search-optimizations/conversational-search/ConversationalFieldMessage';
import ConversationalFieldConfigurations from '@/components/ui/pages/search-optimizations/conversational-search/ConversationalFieldConfigurations';
import ConversationalFieldQuestionAndTone from '@/components/ui/pages/search-optimizations/conversational-search/ConversationalFieldQuestionAndTone';
import { createConversationalSearchAction, getConversationalSearchAction, updateConversationalSearchAction, setFormAction } from '@/store/conversational-search/action';

export type FormData = ConversationalSearch;

const ConfigurationsForm: React.FC = () => {
    const appDispatch = useAppDispatch();
    const firstFeed = useFeeds().firstFeed;
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = useState(false);
    const { formState, conversationalSearch } = useAppSelector((state: RootState) => state.conversationalSearchState);

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            const { similarProductRecommendationsEnabled, recommendationProfileId, ...restFormData } = formData;
            const conversationalSearchFinal = {
                ...restFormData,
                ...(similarProductRecommendationsEnabled && {
                    similarProductRecommendationsEnabled: true,
                    recommendationProfileId: Number(recommendationProfileId),
                }),
            };
            const configurations: Array<SearchConfiguration> = [
                {
                    feedId: firstFeed?.id ?? 0,
                    type: SearchConfigurationType.SEARCH,
                    name: SearchConfigurationName.CONVERSATIONAL_SEARCH_SESSION_LIMIT,
                    value: '2000'
                }
            ];
            if (conversationalSearch === null) {
                await appDispatch(createConversationalSearchAction(conversationalSearchFinal));
                await appDispatch(createOrUpdateMultipleSearchConfigurationsAction(configurations));
            } else {
                await appDispatch(updateConversationalSearchAction(conversationalSearchFinal));
            }
            appDispatch(setFormAction({ type: 'FORM_RESETED' }));
        } catch (error) {
            await appDispatch(getConversationalSearchAction());
        } finally {
            setIsSaving(false);
        }
    };

    const initialValues: FormData = {
        greetingMessage: conversationalSearch?.greetingMessage ?? '',
        aboutStore: conversationalSearch?.aboutStore ?? '',
        frequentQuestions: conversationalSearch?.frequentQuestions ?? [],
        communicationTone: conversationalSearch?.communicationTone ?? CommunicationTone.CASUAL,
        topCategories: conversationalSearch?.topCategories ?? [],
        similarProductRecommendationsEnabled: conversationalSearch?.similarProductRecommendationsEnabled ?? false,
        recommendationProfileId: conversationalSearch?.recommendationProfileId ?? 0,
        imageAssistedSearchEnabled: conversationalSearch?.imageAssistedSearchEnabled ?? true
    };

    return (
        <PageForm
            enableReinitialize
            initialValues={initialValues}
            validationSchema={validationSchema(translations)}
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
            {({ errors, values, touched, handleChange, setFieldTouched, setFieldValue }) => {
                return (
                    <>
                        <SecuredRoleBasedAccess orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}>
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
                            <ConversationalFieldMessage
                                errors={errors}
                                touched={touched}
                                handleChange={handleChange}
                                setFieldTouched={setFieldTouched}
                                values={values}
                            />
                            <ConversationalFieldQuestionAndTone
                                errors={errors}
                                touched={touched}
                                setFieldTouched={setFieldTouched}
                                setFieldValue={setFieldValue}
                                values={values}
                            />
                            <ConversationalFieldConfigurations
                                errors={errors}
                                touched={touched}
                                setFieldTouched={setFieldTouched}
                                setFieldValue={setFieldValue}
                                handleChange={handleChange}
                                values={values}
                            />
                        </Container>
                    </>
                );
            }}
        </PageForm>
    );
};

export default ConfigurationsForm;
