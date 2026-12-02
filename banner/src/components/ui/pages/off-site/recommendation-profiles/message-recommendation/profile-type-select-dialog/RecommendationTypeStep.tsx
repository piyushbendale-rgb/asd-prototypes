import React from 'react';
import { useFormikContext } from 'formik';
import { capitalizeString } from '@/utils/string';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { getStepPath, StepKey } from '@/components/ui/pages/off-site/recommendation-profiles/constants';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import { StepTitle } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/styles/MessageRecommendationForm.style';
import { RecommendationTypeContainer, RecommendationTypeCard } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/profile-type-select-dialog/styles/RecommendationTypeStep.style';

const RecommendationTypeStep: React.FC<
    {
        setCurrentStep: (_step: string) => void;
    }
> = (
    {
        setCurrentStep
    }
) => {
        const { marketingAutomationProviders, recTypes } = useAppSelector((state: RootState) => state.emailRecommendationProfilesState);
        const { translations } = useTranslation();
        const { values, setFieldValue } = useFormikContext<FormData>();

        // We only support recTypes that are available for the selected provider and campaign type.
        const recommendationTypes = marketingAutomationProviders
            .find(provider => provider.name === values.emailServiceProvider)
            ?.campaignTypes.find(campaignType => campaignType.name === values.emailType)?.recTypes
            || [];

        return (
            <>
                <StepTitle>{translations.marketingAutomation!.profileTypeSelectDialogRecType}</StepTitle>
                <RecommendationTypeContainer>
                    {
                        recommendationTypes.map(recType => (
                            <RecommendationTypeCard
                                key={recType}
                                selected={values.recType === recType}
                                onClick={() => {
                                    setFieldValue('recType', recType);
                                    // recType is the just-picked local value, not values.recType
                                    // (which Formik hasn't applied yet this tick) — never stale.
                                    const nextStep = getStepPath(recType, recTypes).at(-1);
                                    if (nextStep !== StepKey.RECOMMENDATION_TYPE) {
                                        setCurrentStep(nextStep!);
                                    }
                                }}
                            >
                                {translations.marketingAutomation![`recTypes-${recType}`] ?? capitalizeString(recType)}
                                <Typography>
                                    {translations.marketingAutomation!['recTypesDescription-' + recType]}
                                </Typography>
                            </RecommendationTypeCard>
                        )
                        )
                    }
                </RecommendationTypeContainer>
            </>
        );
    };

export default RecommendationTypeStep;
