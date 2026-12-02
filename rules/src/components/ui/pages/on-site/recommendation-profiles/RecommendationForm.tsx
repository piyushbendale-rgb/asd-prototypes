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
import SearchConfigurationName from '@/enums/search-configuration-name';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import { SiteRecommendationProfile } from '@/models/SiteRecommendationProfiles';
import Editor from '@/components/ui/pages/on-site/recommendation-profiles/Editor';
import { validationSchema } from '@/components/ui/pages/on-site/recommendation-profiles/validation-schema';
import { RootState, useAppDispatch, useAppSelector, useSearchConfigurations, useTranslation } from '@/store';
import ProfileNameDiscardDialog from '@/components/ui/pages/on-site/recommendation-profiles/ProfileNameDiscardDialog';
import { defaultBoostConfig, defaultPrecision } from '@/components/ui/pages/on-site/recommendation-profiles/constants';
import IntegrationInstructionsDialog from '@/components/ui/pages/on-site/recommendation-profiles/IntegrationInstructionsDialog';
import { BodyWrapper, StyledBody } from '@/components/ui/pages/on-site/recommendation-profiles/styles/RecommendationForm.style';
import { createRecommendationAction, setFormAction, updateRecommendationAction } from '@/store/site-recommendation-profiles/action';

export type FormData = Omit<SiteRecommendationProfile, 'id' | 'updatedAt' | 'userId' | 'status'>

const RecommendationForm: React.FC<{}> = () => {
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const [dialogErrors, setDialogErrors] = useState<Array<string>>([]);
    const { recTypes, currentRecommendation, profileEditorFormState, createDraft } = useAppSelector((state: RootState) => state.siteRecommendationProfilesState);
    const { currentUser } = useAppSelector((state: RootState) => state.usersState);
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { searchConfigurations } = useSearchConfigurations();

    const implementationTypeValues = (() => {
        try {
            return JSON.parse(
                searchConfigurations?.[SearchConfigurationName.IMPLEMENTATION_TYPE]?.value || '[]'
            );
        } catch {
            return [];
        }
    })();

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
                boost: {
                    ...formData.boost,
                    rules: formData.boost?.rules?.map(({ beaconBoost: _beaconBoost, ...rule }) => rule) ?? []
                },
                pinningRules:
                    formData.pinningRules?.map(({ float, ...rule }) => ({
                        ...rule,
                        float: float ?? false,
                    })) ?? [],
            };
            if (profileEditorFormState.mode === 'edit' && currentRecommendation) {
                await appDispatch(updateRecommendationAction({
                    ...currentRecommendation,
                    ...cleanedFormData,
                }));
            } else {
                await appDispatch(createRecommendationAction({
                    ...cleanedFormData,
                    status: 'active',
                    userId: currentUser?.id ?? -1,
                }));
                appDispatch(setFormAction({ type: 'OPEN_EDIT_PROFILE_EDITOR' }));
            }
            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    const initialValues: FormData = {
        tag: currentRecommendation?.tag ?? createDraft?.tag ?? '',
        label: currentRecommendation?.label ?? createDraft?.label ?? '',
        bundleVersionId:
            currentRecommendation?.bundleVersionId === 0
                ? undefined
                : currentRecommendation?.bundleVersionId ?? createDraft?.bundleVersionId ?? undefined,
        recType: currentRecommendation?.recType ?? createDraft?.recType ?? '',
        placement: currentRecommendation?.placement ?? createDraft?.placement ?? '',
        threshold: currentRecommendation?.threshold ?? createDraft?.threshold ?? 4,
        trendingType: currentRecommendation?.trendingType ?? createDraft?.trendingType ?? '',
        precision: currentRecommendation?.precision ?? createDraft?.precision ?? defaultPrecision,
        boost: currentRecommendation?.boost ?? createDraft?.boost ?? defaultBoostConfig,
        filter: currentRecommendation?.filter
            ? cloneDeep(currentRecommendation.filter)
            : createDraft?.filter
                ? cloneDeep(createDraft.filter)
                : {
                    multi: 'and',
                    rules: []
                },
        maxBundleSize: null,
        params: currentRecommendation?.params ?? createDraft?.params ?? {},
        customType: currentRecommendation?.customType ?? createDraft?.customType ?? '',
        presets: {
            limit: currentRecommendation?.presets?.limit ?? createDraft?.presets?.limit ?? null,
            categories: currentRecommendation?.presets?.categories ?? createDraft?.presets?.categories ?? null,
            brands: currentRecommendation?.presets?.brands ?? createDraft?.presets?.brands ?? null,
            blockedItems: currentRecommendation?.presets?.blockedItems ?? createDraft?.presets?.blockedItems ?? null,
            dedupe: currentRecommendation?.presets?.dedupe ?? createDraft?.presets?.dedupe ?? true,
            searchTerm: currentRecommendation?.presets?.searchTerm ?? createDraft?.presets?.searchTerm ?? null
        },
        pinningRules: currentRecommendation?.pinningRules ?? createDraft?.pinningRules ?? []
    };

    return (
        <DialogForm
            initialValues={initialValues}
            validationSchema={() => validationSchema(translations, recTypes, implementationTypeValues)}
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
            DiscardConfirmationText={translations.recommendationProfiles!.discardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.recommendationProfiles!.discardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.recommendationProfiles!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.recommendationProfiles!.discardChangesDialogDisagreeButtonText}
        >
            {() => {
                return (
                    <BodyWrapper>
                        <StyledBody >
                            <Box data-dialog='body'>
                                <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                                {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                                <Editor />
                            </Box>
                        </StyledBody>
                        <Box data-dialog='action' sx={{ flexShrink: 0 }}>
                            <IntegrationInstructionsDialog />
                            <Button
                                variant='outlined'
                                onClick={handleCancel}
                                data-automationtestid='form-discardbutton'
                                disabled={!profileEditorFormState.edited}
                            >
                                {translations.recommendationProfiles!.formDiscardProfileButtonLabel}
                            </Button>

                            <SubmitButton
                                isSaving={isSaving}
                                data-automationtestid='form-saveprofilebutton'
                                startIcon={<Icons.SaveOutlined />}
                            >
                                {translations.recommendationProfiles!.formSaveProfileButtonLabel}
                            </SubmitButton>
                        </Box>
                        <ProfileNameDiscardDialog />
                    </BodyWrapper>
                );
            }}
        </DialogForm>
    );
};

export default RecommendationForm;
