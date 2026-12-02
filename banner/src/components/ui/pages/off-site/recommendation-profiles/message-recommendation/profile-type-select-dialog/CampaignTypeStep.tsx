import React from 'react';
import { useFormikContext } from 'formik';
import { capitalizeString } from '@/utils/string';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { StepKey } from '@/components/ui/pages/off-site/recommendation-profiles/constants';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import { StepTitle } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/styles/MessageRecommendationForm.style';
import { CampaignTypeContainer, CampaignTypeCard } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/profile-type-select-dialog/styles/CampaignTypeStep.style';

const CampaignTypeStep: React.FC<
    {
        setCurrentStep: (_step: string) => void;
    }
> = (
    {
        setCurrentStep
    }
) => {
        const { marketingAutomationProviders } = useAppSelector((state: RootState) => state.emailRecommendationProfilesState);
        const { values, setFieldValue } = useFormikContext<FormData>();
        const campaignTypes = marketingAutomationProviders.find(provider => provider.name === values.emailServiceProvider)?.campaignTypes || [];
        const { translations } = useTranslation();

        return (
            <>
                <StepTitle>{translations.marketingAutomation!.profileTypeSelectDialogCampaignType}</StepTitle>
                <CampaignTypeContainer>
                    {
                        campaignTypes.map(provider => (
                            <CampaignTypeCard
                                key={provider.name}
                                selected={values.emailType === provider.name}
                                onClick={() => {
                                    setFieldValue('emailType', provider.name);
                                    setCurrentStep(StepKey.RECOMMENDATION_TYPE);
                                }}
                            >
                                {/* We do the check ?? since Providers come from /providers endpoint and might not have translations */}
                                {
                                    translations.marketingAutomation![`campaignType-${provider.name}`]
                                    ?? capitalizeString(provider.label)
                                }
                                <Typography>
                                    {translations.marketingAutomation!['campaignTypeDescription-' + provider.name]}
                                </Typography>
                            </CampaignTypeCard>
                        )
                        )
                    }
                </CampaignTypeContainer>
            </>
        );
    };

export default CampaignTypeStep;
