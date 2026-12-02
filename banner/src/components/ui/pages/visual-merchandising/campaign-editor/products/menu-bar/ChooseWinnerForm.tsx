import React, { useState } from 'react';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import SaveCampaignButton from '@/components/ui/pages/visual-merchandising/campaign-editor/SaveCampaignButton';
import { setCampaignChooseWinnerDialogAction, setSelectedWinnerScreenAction } from '@/store/campaign-editor/experiment-action';
import VariationsList from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/experiments/ExperimentVariationsList';
import ExperimentWinnerScreen from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/experiments/ExperimentWinnerScreen';
import { Section, SectionTitle, SectionSubtitle, Container, BackButton, Wrapper } from '@/components/ui/pages/visual-merchandising/campaign-editor/products/menu-bar/styles/ChooseWinnerForm.style';

const ChooseWinnerForm: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [viewState, setViewState] = useState<'VARIATION_LIST' | 'WINNER_SELECTED'>('VARIATION_LIST');
    const { currentExperiment } = useAppSelector((state: RootState) => state.campaignEditorState);

    const handleClose = () => {
        if (viewState === 'WINNER_SELECTED') {
            setViewState('VARIATION_LIST');
            appDispatch(setSelectedWinnerScreenAction(false));
        } else {
            appDispatch(setCampaignChooseWinnerDialogAction({ type: 'CLOSE_DIALOG' }));
        }
    };

    return (
        <Box>
            {/* Dialog Action */}
            <Container data-dialog="body">
                {
                    viewState === 'WINNER_SELECTED'
                        ? <ExperimentWinnerScreen />
                        : <Section>
                            <SectionTitle>
                                {translations.campaignEditor!.chooseWinnerSectionTitle}
                            </SectionTitle>
                            <SectionSubtitle>
                                <ReplaceStringKeyword
                                    inputText={translations.campaignEditor!.chooseWinnerSectionSubtitle}
                                    searchText={'__experiment_link__'}
                                >
                                    <Link
                                        href={`/merchandising-reports/experiments?id=${currentExperiment?.id}`}
                                        target="_blank"
                                        showUnderline={true}
                                    >
                                        {translations.campaignEditor!.chooseWinnerSectionSubtitleExpiredLink}
                                    </Link>
                                </ReplaceStringKeyword>
                            </SectionSubtitle>
                            <VariationsList />
                        </Section>
                }
            </Container>
            {/* Dialog Action */}
            <Box data-dialog="action">
                <Button
                    variant="outlined"
                    onClick={handleClose}
                    data-automationtestid='form-discardbutton'
                >
                    {
                        viewState === 'VARIATION_LIST'
                            ? translations.campaignEditor!.chooseWinnerButtonDismiss
                            : <BackButton>
                                <Icons.ArrowBack />
                                {translations.campaignEditor!.chooseWinnerButtonBackToSelection}
                            </BackButton>
                    }
                </Button>
                {
                    viewState === 'VARIATION_LIST'
                        ? <SubmitButton
                            isSaving={false}
                            onClick={() => {
                                setViewState('WINNER_SELECTED');
                                appDispatch(setSelectedWinnerScreenAction(true));
                            }}
                            data-automationtestid='form-savebutton'
                        >
                            {translations.campaignEditor!.chooseWinnerButtonSelectWinner}
                        </SubmitButton>
                        : <Wrapper>
                            <SaveCampaignButton />
                        </Wrapper>
                }
            </Box>
        </Box>
    );
};

export default ChooseWinnerForm;
