import React from 'react';
import { useTranslation } from '@/store';
import { useFormikContext } from 'formik';
import { getWindowItem } from '@/store/windowStore';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { FormData } from '@/components/ui/pages/on-site/recommendation-profiles/RecommendationForm';
import { StepTitle } from '@/components/ui/pages/on-site/recommendation-profiles/styles/RecommendationForm.style';
import { TrendingTypeContainer, TrendingTypeCard } from '@/components/ui/pages/on-site/recommendation-profiles/profile-type-select-dialog/styles/TrendingTypeStep.style';

const trendingTypes = [
    'site',
    'category',
    'brand'
];

const TrendingTypeStep: React.FC<{}> = () => {
    const { values, setFieldValue } = useFormikContext<FormData>();
    const { translations } = useTranslation();
    const brands = getWindowItem('personalizationBrandLookupResults');

    return (
        <>
            <StepTitle>
                {translations.recommendationProfiles!.profileTypeSelectDialogTrendingType}
            </StepTitle>
            <TrendingTypeContainer>
                {
                    trendingTypes
                        .filter(t => (!brands || brands.length < 2) ? t !== 'brand' : true)
                        .map(trendingType => (
                            <TrendingTypeCard
                                key={trendingType}
                                selected={values.trendingType === trendingType}
                                onClick={() => setFieldValue('trendingType', trendingType)}
                            >
                                {translations.recommendationProfiles!['trendingType-' + trendingType]}
                                <Typography>
                                    {translations.recommendationProfiles!['trendingTypeDescription-' + trendingType]}
                                </Typography>
                            </TrendingTypeCard>
                        )
                        )
                }
            </TrendingTypeContainer>
        </>
    );
};

export default TrendingTypeStep;
