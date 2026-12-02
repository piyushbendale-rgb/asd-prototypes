import delay from 'lodash/delay';
import React, { useState } from 'react';
import cloneDeep from 'lodash/cloneDeep';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { EmailServiceProviders } from '@/enums/email-service-providers';
import SyncDotDigitalDialog from '@/components/ui/common/action-dialog/Index';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import { EmailRecommendationProfile } from '@/models/EmailRecommendationProfiles';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import Editor from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/Editor';
import TestPreview from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/test-preview/TestPreview';
import { validationSchema } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/validation-schema';
import ProfileNameDiscardDialog from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/ProfileNameDiscardDialog';
import { defaultBoostConfig, defaultLayoutSettings, defaultPrecision } from '@/components/ui/pages/off-site/recommendation-profiles/constants';
import IntegrationInstructionsButton from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/IntegrationInstructionsButton';
import { BodyWrapper, ErrorText, StyledBody, TestPreviewDialog } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/styles/MessageRecommendationForm.style';
import { createRecommendationAction, setFormAction, setTestPreviewHtmlDialogOpenAction, updateRecommendationAction, updateUploadTemplateAction } from '@/store/email-recommendation-profiles/action';

export type FormData = Omit<EmailRecommendationProfile, 'id' | 'updatedAt'>;

const MessageRecommendationForm: React.FC = () => {
    const {
        productCardTags,
        currentRecommendation,
        createDraft,
        profileEditorFormState,
        openSyncDotDigitalDialog,
        testPreviewDialogOpen
    } = useAppSelector((state: RootState) => state.emailRecommendationProfilesState);
    const { providers: { dotdigital } } = useAppSelector((state: RootState) => state.externalAuthorizationsState);
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const [isSavingSync, setIsSavingSync] = useState<boolean>(false);
    const [dialogErrors, setDialogErrors] = useState<Array<string>>([]);
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();

    const handleCloseDiscardDialog = () => appDispatch(setFormAction({ type: 'CLOSE_PROFILE_EDITOR_FORM_DISCARD_DIALOG' }));

    const handleCancel = () => {
        if (profileEditorFormState.edited) {
            appDispatch(setFormAction({ type: 'OPEN_PROFILE_EDITOR_FORM_DISCARD_DIALOG' }));
        } else {
            handleCloseForm();
        }
    };

    const handleCloseForm = () => {
        delay(() => appDispatch(setFormAction({ type: 'CLOSE_PROFILE_EDITOR_FORM' })), 500);
    };

    const handleSaveProfile = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            const cleanedFormData = {
                ...formData,
                filter: {
                    ...formData.filter,
                    rules: formData.filter.rules.map(({ betweenValue, ...rule }) => {
                        // If operator is between, put betweenValue back. 
                        // Otherwise, 'betweenValue' is skipped (removed).
                        return rule.operator === 'between'
                            ? { ...rule, betweenValue }
                            : rule;
                    })
                }
            };
            if (
                profileEditorFormState.mode === 'edit'
                && currentRecommendation
            ) {
                await appDispatch(updateRecommendationAction({
                    ...currentRecommendation,
                    ...cleanedFormData,
                }));
            } else {
                await appDispatch(createRecommendationAction({
                    ...cleanedFormData
                }));
            }
            // If dotdigital is the selected provider, open the sync dialog. Otherwise, close the form.
            if (cleanedFormData.emailServiceProvider === EmailServiceProviders.Dotdigital) {
                appDispatch(setFormAction({ type: 'OPEN_SYNC_DOTDIGITAL_DIALOG' }));
            } else {
                handleCloseForm();
            }
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    const handleSyncDotDigitalDialog = async (values: FormData) => {
        try {
            setIsSavingSync(true);
            await appDispatch(updateUploadTemplateAction(values.tag));
            handleCloseForm();
        } catch (error) {
            // If the sync fails, do nothing.
        } finally {
            setIsSavingSync(false);
        }
    };

    const initialValues: FormData = {
        tag: currentRecommendation?.tag ?? createDraft?.tag ?? '',
        label: currentRecommendation?.label ?? createDraft?.label ?? '',
        emailType: currentRecommendation?.emailType ?? createDraft?.emailType ?? '',
        recType: currentRecommendation?.recType ?? createDraft?.recType ?? '',
        trendingType: currentRecommendation?.trendingType ?? createDraft?.trendingType ?? '',
        emailServiceProvider: currentRecommendation?.emailServiceProvider ?? createDraft?.emailServiceProvider ?? '',
        productCardTag: currentRecommendation?.productCardTag ?? createDraft?.productCardTag ?? productCardTags?.[0]?.templateName ?? '',
        layoutSettings: currentRecommendation?.layoutSettings ?? createDraft?.layoutSettings ?? defaultLayoutSettings,
        precision: currentRecommendation?.precision ?? createDraft?.precision ?? defaultPrecision,
        boost: currentRecommendation?.boost ?? createDraft?.boost ?? defaultBoostConfig,
        presets: currentRecommendation?.presets ?? createDraft?.presets ?? {
            limit: null,
            categories: [],
            brands: [],
            blockedItems: [],
            dedupe: null,
            searchTerm: null
        },
        pinningRules: currentRecommendation?.pinningRules ?? createDraft?.pinningRules ?? [],
        filter: currentRecommendation?.filter
            ? cloneDeep(currentRecommendation?.filter)
            : createDraft?.filter
                ? cloneDeep(createDraft?.filter)
                : {
                    multi: 'and',
                    rules: []
                },
        status: '',
        platform: '',
        userId: 0,
        messagingProviderSyncedAt: ''
    };

    return (
        <DialogForm
            initialValues={initialValues}
            validationSchema={() => validationSchema(translations)}
            onSubmit={handleSaveProfile}
            formEdited={(isChangeTracked) => {
                setDialogErrors([]);
                if (isChangeTracked) {
                    if (profileEditorFormState.edited) return;
                    appDispatch(setFormAction({ type: 'PROFILE_EDITOR_FORM_EDITED' }));
                    return;
                }
                appDispatch(setFormAction({ type: 'PROFILE_EDITOR_FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={profileEditorFormState.openDiscardDialog}
            DiscardConfirmationCancelAction={handleCloseDiscardDialog}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.marketingAutomation!.discardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.marketingAutomation!.discardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.marketingAutomation!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.marketingAutomation!.discardChangesDialogDisagreeButtonText}
        >
            {({ values }) => {
                return (
                    <BodyWrapper>
                        <StyledBody>
                            <Box data-dialog='body'>
                                <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                                {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                                <Editor />
                            </Box>
                        </StyledBody>

                        <Box data-dialog='action'>
                            {currentRecommendation?.id && <IntegrationInstructionsButton />}
                            <Button
                                variant='outlined'
                                onClick={handleCancel}
                                data-automationtestid='form-discardbutton'
                                disabled={!profileEditorFormState.edited}
                            >
                                {translations.marketingAutomation!.formDiscardProfileButtonLabel}
                            </Button>

                            <SubmitButton
                                isSaving={isSaving}
                                data-automationtestid='form-saveprofilebutton'
                                startIcon={<Icons.SaveOutlined />}
                            >
                                {translations.marketingAutomation!.formSaveProfileButtonLabel}
                            </SubmitButton>
                        </Box>

                        <SyncDotDigitalDialog
                            loading={isSavingSync}
                            openDialog={openSyncDotDigitalDialog}
                            handleClose={handleCloseForm}
                            disabled={dotdigital?.credentials?.username === ''
                                || !dotdigital?.credentials?.username
                                || dotdigital?.credentials?.password === ''
                                || !dotdigital?.credentials?.password}
                            handleAction={() => handleSyncDotDigitalDialog(values)}
                            title={translations.marketingAutomation!.formEmailRecommendationsSyncToDotdigitalTitle}
                            disagreeText={translations.marketingAutomation!.formEmailRecommendationsSyncToDotdigitalDisagreeText}
                            agreeText={translations.marketingAutomation!.formEmailRecommendationsSyncToDotdigitalAgreeText}
                            confirmationText={
                                <>
                                    {translations.marketingAutomation!.formEmailRecommendationsSyncToDotdigitalconfirmationText}
                                    {(dotdigital?.credentials?.username === ''
                                        || !dotdigital?.credentials?.username
                                        || dotdigital?.credentials?.password === ''
                                        || !dotdigital?.credentials?.password)
                                        && <ErrorText>
                                            {translations.marketingAutomation!.formEmailRecommendationsSyncToDotdigitalErrorText}
                                        </ErrorText>
                                    }
                                </>
                            }
                        />
                        <ProfileNameDiscardDialog />
                        <TestPreviewDialog
                            open={testPreviewDialogOpen}
                            title={translations.marketingAutomation!.previewPopupTitle}
                            onClose={() => appDispatch(setTestPreviewHtmlDialogOpenAction(false))}
                        >
                            <TestPreview />
                        </TestPreviewDialog>
                    </BodyWrapper>
                );
            }}
        </DialogForm >
    );
};

export default MessageRecommendationForm;
