import React from 'react';
import { Typography } from '@mui/material';
import Icons from '@/components/ui/common/elements/Icons';
import { RootState, useAppSelector, useTranslation } from '@/store';
import { WinnerContainer } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/experiments/styles/ToolbarContent.style';

const ExperimentWinnerScreen: React.FC = () => {
    const { currentCampaignIndex, currentExperiment } = useAppSelector((state: RootState) => state.campaignEditorState);
    const selectedVariation = currentExperiment?.variations[currentCampaignIndex];
    const { translations } = useTranslation();

    return (
        <WinnerContainer>
            <Icons.Celebration />
            <Typography>{translations.campaignEditor!.selectWinnerTitle?.replace('__winnerName__', selectedVariation?.name ?? '')}</Typography>
            <Typography>{translations.campaignEditor!.selectWinnerSubTitle}</Typography>
        </WinnerContainer>
    );
};

export default ExperimentWinnerScreen;
