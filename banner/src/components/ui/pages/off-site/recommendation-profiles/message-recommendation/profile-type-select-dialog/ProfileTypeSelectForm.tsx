import delay from 'lodash/delay';
import React, { useState } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { setEditorHeaderValuesAction } from '@/store/email-recommendation-editor/action';
import { getRecommendedProductsAction, setCreateDraftAction, setFormAction } from '@/store/email-recommendation-profiles/action';
import { validationSchema } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/validation-schema';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import ProviderStep from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/profile-type-select-dialog/ProviderStep';
import CampaignTypeStep from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/profile-type-select-dialog/CampaignTypeStep';
import TrendingTypeStep from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/profile-type-select-dialog/TrendingTypeStep';
import StepProgressHeader from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/profile-type-select-dialog/StepProgressHeader';
import { defaultBoostConfig, defaultLayoutSettings, defaultPrecision, getStepPath, StepKey } from '@/components/ui/pages/off-site/recommendation-profiles/constants';
import RecommendationTypeStep from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/profile-type-select-dialog/RecommendationTypeStep';
import { BodyWrapper, StyledBody } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/profile-type-select-dialog/styles/ProfileTypeSelectForm.style';

// The wizard only advances after a selection is made, so the current step
// can be derived from the values already present in the draft: Provider ->
// Campaign Type -> Recommendation Type -> Trending Type, where the last leg
// only exists for recTypes whose step path is longer than the base path.
const getCurrentStep = (
    draft: FormData | null,
    recTypes: Record<string, string>
): string => {
    if (!draft?.emailServiceProvider) return StepKey.PROVIDER;
    if (!draft?.emailType) return StepKey.CAMPAIGN_TYPE;
    if (!draft?.recType) return StepKey.RECOMMENDATION_TYPE;

    const stepPath = getStepPath(draft.recType, recTypes);
    return stepPath[stepPath.length - 1];
};

const ProfileTypeSelectForm: React.FC<{}> = () => {
    const [dialogErrors, setDialogErrors] = useState<Array<string>>([]);
    const { recTypes, productCardTags, createDraft, selectProfileFormState } = useAppSelector((state: RootState) => state.emailRecommendationProfilesState);
    const [currentStep, setCurrentStep] = useState<string>(() => getCurrentStep(createDraft, recTypes));
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();

    const handleCloseDiscardDialog = () => appDispatch(setFormAction({ type: 'CLOSE_SELECT_PROFILE_FORM_DISCARD_DIALOG' }));
    const handleCloseForm = () => delay(() => appDispatch(setFormAction({ type: 'CLOSE_SELECT_PROFILE_FORM' })), 500);

    const handleCreateProfile = (values: FormData) => {
        if (values.recType === recTypes.TRENDING && values.trendingType) {
            appDispatch(getRecommendedProductsAction({
                recType: values.recType,
                filter: values.filter,
                trendingType: values.trendingType,
                precision: values.precision,
                boostAndSorts: values.boost
            }));
        }

        appDispatch(setEditorHeaderValuesAction({
            label: values.label,
            emailServiceProvider: values.emailServiceProvider,
            campaignType: values.emailType,
            recType: values.recType,
            trendingType: values.trendingType ?? '',
        }));

        appDispatch(setCreateDraftAction(values));
        appDispatch(setFormAction({ type: 'OPEN_PROFILE_EDITOR' }));
    };

    const initialValues: any = createDraft ?? {
        tag: '',
        label: '',
        emailType: '',
        recType: '',
        trendingType: '',
        emailServiceProvider: '',
        productCardTag: productCardTags?.[0]?.templateName ?? '',
        layoutSettings: defaultLayoutSettings,
        precision: defaultPrecision,
        boost: defaultBoostConfig,
        filter: {
            multi: 'and',
            rules: []
        }
    };

    return (
        <DialogForm
            initialValues={initialValues}
            validationSchema={() => validationSchema(translations)}
            onSubmit={handleCreateProfile}
            formEdited={(isChangeTracked) => {
                setDialogErrors([]);
                if (isChangeTracked) {
                    if (selectProfileFormState.edited) return;
                    appDispatch(setFormAction({ type: 'SELECT_PROFILE_FORM_EDITED' }));
                    return;
                }
                appDispatch(setFormAction({ type: 'SELECT_PROFILE_FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={selectProfileFormState.openDiscardDialog}
            DiscardConfirmationCancelAction={handleCloseDiscardDialog}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.marketingAutomation!.discardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.marketingAutomation!.discardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.marketingAutomation!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.marketingAutomation!.discardChangesDialogDisagreeButtonText}
        >
            {({ values }) => {
                // Resolved fresh every render off values.recType, so the path (and the
                // breadcrumb it drives) grows/shrinks the moment recType changes.
                const stepPath = getStepPath(values.recType, recTypes);
                const isFinalStep = currentStep === stepPath[stepPath.length - 1];

                return (
                    <BodyWrapper>
                        <StyledBody>
                            <Box data-dialog='body'>
                                <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                                <StepProgressHeader
                                    steps={stepPath}
                                    currentStep={currentStep}
                                    onStepSelect={setCurrentStep}
                                />
                                {currentStep === StepKey.PROVIDER
                                    && <ProviderStep
                                        setCurrentStep={setCurrentStep}
                                    />
                                }
                                {currentStep === StepKey.CAMPAIGN_TYPE
                                    && <CampaignTypeStep
                                        setCurrentStep={setCurrentStep}
                                    />
                                }
                                {currentStep === StepKey.RECOMMENDATION_TYPE
                                    && <RecommendationTypeStep
                                        setCurrentStep={setCurrentStep}
                                    />
                                }
                                {currentStep === StepKey.TRENDING_TYPE
                                    && <TrendingTypeStep />
                                }
                            </Box>
                        </StyledBody>
                        <Box data-dialog='action'>
                            <Button
                                variant='outlined'
                                onClick={() => appDispatch(setFormAction({ type: 'OPEN_SELECT_PROFILE_FORM_DISCARD_DIALOG' }))}
                                data-automationtestid='form-cancelbutton'
                            >
                                {translations.marketingAutomation!.createFormCancelButtonLabel}
                            </Button>
                            <Button
                                variant='contained'
                                onClick={() => handleCreateProfile(values)}
                                data-automationtestid='form-createprofilebutton'
                                disabled={!isFinalStep || !values[currentStep as keyof typeof values]}
                            >
                                {translations.marketingAutomation!.createFormCreateProfileButtonLabel}
                            </Button>
                        </Box>
                    </BodyWrapper>
                );
            }}
        </DialogForm >
    );
};

export default ProfileTypeSelectForm;
