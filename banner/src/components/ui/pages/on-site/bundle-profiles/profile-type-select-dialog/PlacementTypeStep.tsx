import React from 'react';
import { useTranslation } from '@/store';
import { useFormikContext } from 'formik';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { StepKey } from '@/components/ui/pages/on-site/bundle-profiles/constants';
import { FormData } from '@/components/ui/pages/on-site/bundle-profiles/RecommendationForm';
import { StepTitle } from '@/components/ui/pages/on-site/bundle-profiles/styles/RecommendationForm.style';
import { PlacementTypeCard, PlacementTypeContainer } from '@/components/ui/pages/on-site/bundle-profiles/profile-type-select-dialog/styles/PlacementTypeStep.style';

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
                    {translations.bundleProfiles!.profileTypeSelectDialogPlacement}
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
                                {translations.bundleProfiles!['placementOptions-' + p]}
                                <Typography>
                                    {translations.bundleProfiles!['placementOptionsDescription-' + p]}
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
