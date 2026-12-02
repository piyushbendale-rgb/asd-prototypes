import React from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { addCampaignVariationAction } from '@/store/campaign-editor/experiment-action';
import { MaxExperimentVariations } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/constants';
import VariationsList from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/experiments/ExperimentVariationsList';
import { Section, SectionTitle, SectionSubtitle, VariationsLimit } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/experiments/styles/ExperimentVariations';

const ExperimentVariations: React.FC = () => {
    const { experimentLiveState, currentExperiment, slotSelectionState } = useAppSelector((state: RootState) => state.campaignEditorState);
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();

    return (
        <Section>
            <SectionTitle>
                {
                    ['EXPIRED'].includes(experimentLiveState)
                        ? translations.campaignEditor!.experimentSetupVariationLikeToCommit
                        : translations.campaignEditor!.experimentSetupVariationTitle
                }
            </SectionTitle>
            <SectionSubtitle>
                {
                    ['EXPIRED'].includes(experimentLiveState)
                        ? translations.campaignEditor!.experimentControlDescription
                        : translations.campaignEditor!.experimentVariationDescription
                }
            </SectionSubtitle>
            <VariationsList />
            {
                experimentLiveState !== 'EXPIRED'
                && <>
                    <Button
                        size="small"
                        variant="outlined"
                        startIcon={<Icons.Add />}
                        disabled={
                            (currentExperiment?.variations?.length ?? 0) >= MaxExperimentVariations
                            || ['LIVE', 'EXPIRED'].includes(experimentLiveState)
                            || !!slotSelectionState.mode
                        }
                        onClick={() => appDispatch(addCampaignVariationAction())}
                    >
                        {translations.campaignEditor!.experimentAddVariationButtonText}
                    </Button>
                    {
                        currentExperiment?.variations?.length === 5
                        && <VariationsLimit>
                            {translations.campaignEditor!.experimentAddVariationLimitBannerText}
                        </VariationsLimit>
                    }
                </>
            }
        </Section >
    );
};

export default ExperimentVariations;
