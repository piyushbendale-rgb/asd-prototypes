import React from 'react';
import { useTranslation } from '@/store';
import { useFormikContext } from 'formik';
import { getWindowItem } from '@/store/windowStore';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { FormData } from '@/components/ui/pages/on-site/bundle-profiles/RecommendationForm';
import { StepTitle } from '@/components/ui/pages/on-site/bundle-profiles/styles/RecommendationForm.style';
import { TrendingTypeContainer, TrendingTypeCard } from '@/components/ui/pages/on-site/bundle-profiles/profile-type-select-dialog/styles/TrendingTypeStep.style';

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
                {translations.bundleProfiles!.profileTypeSelectDialogTrendingType}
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
                                {translations.bundleProfiles!['trendingType-' + trendingType]}
                                <Typography>
                                    {translations.bundleProfiles!['trendingTypeDescription-' + trendingType]}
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
