import React from 'react';
import Image from 'next/image';
import { useFormikContext } from 'formik';
import { capitalizeString } from '@/utils/string';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import { StepKey } from '@/components/ui/pages/off-site/recommendation-profiles/constants';
import { MARKETING_LOGO } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/constants';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import { StepTitle } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/styles/MessageRecommendationForm.style';
import { ProviderCard, ProviderContainer } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/profile-type-select-dialog/styles/ProviderStep.style';

const ProviderStep: React.FC<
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
        const { translations } = useTranslation();

        return (
            <>
                <StepTitle>{translations.marketingAutomation!.profileTypeSelectDialogProviderType}</StepTitle>
                <ProviderContainer>
                    {marketingAutomationProviders.map(provider => {
                        const { logo } = MARKETING_LOGO[provider.name as keyof typeof MARKETING_LOGO] || {};
                        return logo ? (
                            <ProviderCard
                                key={provider.name}
                                selected={values.emailServiceProvider === provider.name}
                                onClick={() => {
                                    setFieldValue('emailServiceProvider', provider.name);
                                    setCurrentStep(StepKey.CAMPAIGN_TYPE);
                                }}
                            >
                                <Box>
                                    <Image
                                        src={logo}
                                        alt={provider.label}
                                        width={40}
                                        height={40}
                                    />
                                </Box>
                                {capitalizeString(provider.label)}
                            </ProviderCard>
                        )
                            : null;
                    }
                    )
                    }
                </ProviderContainer>
            </>
        );
    };

export default ProviderStep;
