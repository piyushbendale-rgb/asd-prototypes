import delay from 'lodash/delay';
import React, { useState } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import SearchConfigurationName from '@/enums/search-configuration-name';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import { setEditorHeaderValuesAction } from '@/store/bundle-recommendation-editor/action';
import { FormData } from '@/components/ui/pages/on-site/bundle-profiles/RecommendationForm';
import { getRecommendedProductsAction } from '@/store/bundle-recommendation-products/action';
import { validationSchema } from '@/components/ui/pages/on-site/bundle-profiles/validation-schema';
import { setCreateDraftAction, setFormAction } from '@/store/bundle-recommendation-profiles/action';
import { RootState, useAppDispatch, useAppSelector, useSearchConfigurations, useTranslation } from '@/store';
import { defaultBoostConfig, defaultPrecision, getStepPath, StepKey } from '@/components/ui/pages/on-site/bundle-profiles/constants';
import TrendingTypeStep from '@/components/ui/pages/on-site/bundle-profiles/profile-type-select-dialog/TrendingTypeStep';
import PlacementTypeStep from '@/components/ui/pages/on-site/bundle-profiles/profile-type-select-dialog/PlacementTypeStep';
import StepProgressHeader from '@/components/ui/pages/on-site/bundle-profiles/profile-type-select-dialog/StepProgressHeader';
import RecommendationTypeStep from '@/components/ui/pages/on-site/bundle-profiles/profile-type-select-dialog/RecommendationTypeStep';
import { BodyWrapper, StyledBody } from '@/components/ui/pages/on-site/bundle-profiles/profile-type-select-dialog/styles/ProfileTypeSelectForm.style';

// The wizard only advances after a selection is made, so the current step
// can be derived from the values already present in the draft: Placement ->
// Recommendation Type -> Trending Type, where the last leg only exists for
// recTypes whose step path is longer than the base path.
const getCurrentStep = (
    draft: FormData | null,
    recTypes: Record<string, string>
): string => {
    if (!draft?.placement) return StepKey.PLACEMENT;
    if (!draft?.recType) return StepKey.RECOMMENDATION_TYPE;

    const stepPath = getStepPath(draft.recType, recTypes);
    return stepPath[stepPath.length - 1];
};

const ProfileTypeSelectForm: React.FC<{}> = () => {
    const [dialogErrors, setDialogErrors] = useState<Array<string>>([]);
    const { recTypes, createDraft, selectProfileFormState } = useAppSelector((state: RootState) => state.bundleRecommendationProfilesState);
    const [currentStep, setCurrentStep] = useState<string>(() => getCurrentStep(createDraft, recTypes));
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

    const handleCloseDiscardDialog = () => appDispatch(setFormAction({ type: 'CLOSE_SELECT_PROFILE_FORM_DISCARD_DIALOG' }));
    const handleCloseForm = () => delay(() => appDispatch(setFormAction({ type: 'CLOSE_SELECT_PROFILE_FORM' })), 500);

    const handleCreateProfile = (values: FormData) => {
        values.customType = values.recType === recTypes.CUSTOM_BUNDLE ? 'dynamic' : '';

        if (values.recType === recTypes.TRENDING_BUNDLE && values.trendingType === 'site') {
            appDispatch(getRecommendedProductsAction(values));
        }

        appDispatch(setEditorHeaderValuesAction({
            recType: values.recType,
            customType: values.customType,
            trendingType: values.trendingType ?? '',
            placement: values.placement,
            label: values.label,
        }));

        appDispatch(setCreateDraftAction({
            tag: values.tag,
            label: values.label,
            bundleVersionId: values.bundleVersionId,
            recType: values.recType,
            placement: values.placement,
            threshold: values.threshold,
            trendingType: values.trendingType,
            precision: values.precision,
            boost: values.boost,
            filter: values.filter,
            params: values.params,
            customType: values.customType,
            presets: values.presets,
            pinningRules: values.pinningRules,
            userId: 0,
            status: ''
        }));
        appDispatch(setFormAction({ type: 'OPEN_PROFILE_EDITOR' }));
    };

    const initialValues: any = createDraft ?? {
        tag: '',
        label: '',
        bundleVersionId: undefined,
        recType: '',
        placement: '',
        threshold: 4,
        trendingType: '',
        precision: defaultPrecision,
        boost: defaultBoostConfig,
        filter: {
            multi: 'and',
            rules: []
        },
        params: {},
        customType: '',
        presets: {
            limit: null,
            categories: null,
            brands: null,
            blockedItems: null,
            dedupe: true,
            searchTerm: null
        },
        pinningRules: []
    };

    return (
        <DialogForm
            initialValues={initialValues}
            validationSchema={() => validationSchema(translations, recTypes, implementationTypeValues)}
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
            DiscardConfirmationText={translations.bundleProfiles!.discardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.bundleProfiles!.discardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.bundleProfiles!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.bundleProfiles!.discardChangesDialogDisagreeButtonText}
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
                                {currentStep === StepKey.PLACEMENT
                                    && <PlacementTypeStep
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
                                {translations.bundleProfiles!.createFormCancelButtonLabel}
                            </Button>
                            <Button
                                variant='contained'
                                onClick={() => handleCreateProfile(values)}
                                data-automationtestid='form-createprofilebutton'
                                disabled={!isFinalStep || !values[currentStep as keyof typeof values]}
                            >
                                {translations.bundleProfiles!.createFormCreateProfileButtonLabel}
                            </Button>
                        </Box>
                    </BodyWrapper>
                );
            }}
        </DialogForm >
    );
};

export default ProfileTypeSelectForm;
