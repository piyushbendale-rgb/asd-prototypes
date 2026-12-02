import React from 'react';
import { useTranslation } from '@/store';
import { useFormikContext } from 'formik';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import { StepTitle } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/styles/MessageRecommendationForm.style';
import { TrendingTypeContainer, TrendingTypeCard } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/profile-type-select-dialog/styles/TrendingTypeStep.style';

const TrendingTypeStep: React.FC<{}> = () => {
    const { values, setFieldValue } = useFormikContext<FormData>();
    const { translations } = useTranslation();
    const options = [
        {
            name: 'site',
            label: translations.marketingAutomation!.trendingTypeSiteLabel,
            description: translations.marketingAutomation!.trendingTypeSiteDescription,
        },
        {
            name: 'category',
            label: translations.marketingAutomation!.trendingTypeCategoryLabel,
            description: translations.marketingAutomation!.trendingTypeCategoryDescription,
        },
        {
            name: 'brand',
            label: translations.marketingAutomation!.trendingTypeBrandLabel,
            description: translations.marketingAutomation!.trendingTypeBrandDescription,
        }
    ];

    return (
        <>
            <StepTitle>
                {translations.marketingAutomation!.profileTypeSelectDialogTrendingType}
            </StepTitle>

            <TrendingTypeContainer>
                {options.map(option => (
                    <TrendingTypeCard
                        key={option.name}
                        selected={values.trendingType === option.name}
                        onClick={() => setFieldValue('trendingType', option.name)}
                    >
                        {option.label}
                        <Typography>
                            {option.description}
                        </Typography>
                    </TrendingTypeCard>
                ))}
            </TrendingTypeContainer>
        </>
    );
};

export default TrendingTypeStep;
