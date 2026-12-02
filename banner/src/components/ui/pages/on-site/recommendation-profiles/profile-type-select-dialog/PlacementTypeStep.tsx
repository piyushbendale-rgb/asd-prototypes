import React from 'react';
import { useTranslation } from '@/store';
import { useFormikContext } from 'formik';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { FormData } from '@/components/ui/pages/on-site/recommendation-profiles/RecommendationForm';
import { StepKey } from '@/components/ui/pages/on-site/recommendation-profiles/constants';
import { StepTitle } from '@/components/ui/pages/on-site/recommendation-profiles/styles/RecommendationForm.style';
import { PlacementTypeCard, PlacementTypeContainer } from '@/components/ui/pages/on-site/recommendation-profiles/profile-type-select-dialog/styles/PlacementTypeStep.style';

const placements = [
    'product-page',
    'home-page',
    'no-results-page',
    'confirmation-page',
    'cart-page',
    '404-page',
    'user-account-page',
    'other',
];

const PlacementTypeStep: React.FC<
    {
        setCurrentStep: (_step: string) => void;
    }
> = (
    {
        setCurrentStep
    }
) => {
        const { values, setFieldValue } = useFormikContext<FormData>();
        const { translations } = useTranslation();
        return (
            <>
                <StepTitle>
                    {translations.recommendationProfiles!.profileTypeSelectDialogPlacement}
                </StepTitle>
                <PlacementTypeContainer>
                    {placements.map(p => {
                        return (
                            <PlacementTypeCard
                                key={p}
                                selected={values.placement === p}
                                onClick={() => {
                                    setFieldValue('placement', p);
                                    setCurrentStep(StepKey.RECOMMENDATION_TYPE);
                                }}
                            >
                                {translations.recommendationProfiles!['placementOptions-' + p]}
                                <Typography>
                                    {translations.recommendationProfiles!['placementOptionsDescription-' + p]}
                                </Typography>
                            </PlacementTypeCard>
                        );
                    })
                    }
                </PlacementTypeContainer>
            </>
        );
    };

export default PlacementTypeStep;
