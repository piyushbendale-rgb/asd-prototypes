import React, { useState } from 'react';
import { useAppSelector, useTranslation } from '@/store';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { defaultLayoutSettings } from '@/components/ui/pages/off-site/recommendation-profiles/constants';
import IntegrationInstructions from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/IntegrationInstructions';
import { IntegrationInstructionsDialog } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/styles/IntegrationInstructions.style';

const IntegrationInstructionsButton: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const { currentRecommendation } = useAppSelector((state) => state.emailRecommendationProfilesState);
    const [showIntegrationInstructions, setShowIntegrationInstructions] = useState<boolean>(false);

    const handleShowIntegrationInstructions = () => {
        setShowIntegrationInstructions(true);
    };

    const handleCloseIntegrationInstructions = () => setShowIntegrationInstructions(false);

    return (
        <>
            <Button
                variant='outlined'
                onClick={handleShowIntegrationInstructions}
                data-automationtestid='form-showintegrationinstructions'
                sx={{ marginRight: 'auto' }}
            >
                {translations.marketingAutomation!.formShowIntegrationButtonLabel}
            </Button>

            <IntegrationInstructionsDialog
                open={showIntegrationInstructions}
                title={translations.marketingAutomation!.integrationInstructionsDialogTitle}
                onClose={handleCloseIntegrationInstructions}
            >
                <IntegrationInstructions
                    tag={currentRecommendation?.tag ?? ''}
                    emailServiceProvider={currentRecommendation?.emailServiceProvider ?? ''}
                    layoutSettings={currentRecommendation?.layoutSettings ?? defaultLayoutSettings}
                />
            </IntegrationInstructionsDialog>
        </>
    );
};

export default IntegrationInstructionsButton;
