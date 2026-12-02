import React from 'react';
import { useFormikContext } from 'formik';
import { capitalizeString } from '@/utils/string';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { RootState, useAppSelector, useFeaturePermissions, useTranslation } from '@/store';
import { FormData } from '@/components/ui/pages/on-site/recommendation-profiles/RecommendationForm';
import { defaultBundlePrecision, getStepPath, StepKey } from '@/components/ui/pages/on-site/recommendation-profiles/constants';
import { StepTitle } from '@/components/ui/pages/on-site/recommendation-profiles/styles/RecommendationForm.style';
import { RecommendationTypeCard, RecommendationTypeContainer } from '@/components/ui/pages/on-site/recommendation-profiles/profile-type-select-dialog/styles/RecommendationTypeStep.style';

const RecommendationTypeStep: React.FC<
    {
        setCurrentStep: (_step: string) => void;
    }
> = (
    {
        setCurrentStep
    }
) => {
        const { recTypes } = useAppSelector((state: RootState) => state.siteRecommendationProfilesState);
        const { values, setFieldValue } = useFormikContext<FormData>();
        const { translations } = useTranslation();
        const { featurePermissions } = useFeaturePermissions();

        const recTypeVisibilityRules: Record<string,
            {
                pageType: string[];
                featurePermission?: string;
            }
        > = {
            [recTypes.CROSS_SELL]: {
                pageType: ['product-page']
            },
            [recTypes.SIMILAR]: {
                pageType: ['product-page']
            }
        };

        return (
            <>
                <StepTitle>
                    {translations.recommendationProfiles!.profileTypeSelectDialogRecType}
                </StepTitle>
                <RecommendationTypeContainer>
                    {
                        Object.values(recTypes)
                            .filter(recType => !recTypeVisibilityRules[recType] || recTypeVisibilityRules[recType].pageType.includes(values.placement))
                            .filter(recType => !recTypeVisibilityRules[recType]?.featurePermission || featurePermissions[recTypeVisibilityRules[recType].featurePermission])
                            .map(recType => (
                                <RecommendationTypeCard
                                    key={recType}
                                    selected={values.recType === recType}
                                    onClick={() => {
                                        setFieldValue('recType', recType);
                                        setFieldValue('precision', defaultBundlePrecision);
                                        // recType is the just-picked local value, not values.recType
                                        // (which Formik hasn't applied yet this tick) — never stale.
                                        const nextStep = getStepPath(recType, recTypes).at(-1);
                                        if (nextStep !== StepKey.RECOMMENDATION_TYPE) {
                                            setCurrentStep(nextStep!);
                                        }
                                    }}
                                >
                                    {translations.recommendationProfiles![`recTypes-${recType}`] ?? capitalizeString(recType)}
                                    <Typography>
                                        {translations.recommendationProfiles!['recTypesDescription-' + recType]}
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
