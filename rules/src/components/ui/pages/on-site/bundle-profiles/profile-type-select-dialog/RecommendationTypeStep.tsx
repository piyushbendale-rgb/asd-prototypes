import React from 'react';
import { useFormikContext } from 'formik';
import { capitalizeString } from '@/utils/string';
import FeaturePermissionName from '@/enums/feature-permission-name';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { RootState, useAppSelector, useFeaturePermissions, useTranslation } from '@/store';
import { FormData } from '@/components/ui/pages/on-site/bundle-profiles/RecommendationForm';
import { StepTitle } from '@/components/ui/pages/on-site/bundle-profiles/styles/RecommendationForm.style';
import { defaultBundlePrecision, getStepPath, StepKey } from '@/components/ui/pages/on-site/bundle-profiles/constants';
import { RecommendationTypeCard, RecommendationTypeContainer } from '@/components/ui/pages/on-site/bundle-profiles/profile-type-select-dialog/styles/RecommendationTypeStep.style';

const RecommendationTypeStep: React.FC<
    {
        setCurrentStep: (_step: string) => void;
    }
> = (
    {
        setCurrentStep
    }
) => {
        const { recTypes } = useAppSelector((state: RootState) => state.bundleRecommendationProfilesState);
        const { values, setFieldValue } = useFormikContext<FormData>();
        const { translations } = useTranslation();
        const { featurePermissions } = useFeaturePermissions();

        const recTypeVisibilityRules = {
            [recTypes.CROSS_SELL_BUNDLE]: {
                pageType: ['product-page'],
                featurePermission: FeaturePermissionName.BUNDLE_RECOMMENDATIONS
            },
        };

        return (
            <>
                <StepTitle>
                    {translations.bundleProfiles!.profileTypeSelectDialogRecType}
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
                                    {translations.bundleProfiles![`recTypes-${recType}`] ?? capitalizeString(recType)}
                                    <Typography>
                                        {translations.bundleProfiles!['recTypesDescription-' + recType]}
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
