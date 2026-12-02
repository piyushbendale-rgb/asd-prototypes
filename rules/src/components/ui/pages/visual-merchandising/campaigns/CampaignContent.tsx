import React from 'react';
import { CampaignType } from '@/enums/campaigns-type';
import { setMoveFormAction } from '@/store/campaigns/action';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import MoveForm from '@/components/ui/pages/visual-merchandising/campaigns//MoveForm';
import EmptyList from '@/components/ui/pages/visual-merchandising/campaigns/EmptyList';
import CampaignList from '@/components/ui/pages/visual-merchandising/campaigns/CampaignList';
import AddNewCampaign from '@/components/ui/pages/visual-merchandising/campaigns/AddNewCampaign';
import BulkCampaignDelete from '@/components/ui/pages/visual-merchandising/campaigns/BulkCampaignDelete';
import CampaignCreateDialog from '@/components/ui/pages/visual-merchandising/campaign-create-dialog/Index';
import { CampaignTabActions, CampaignTabButtonGroup, CampaignTabContent, Dialog, TitleSubtitleWrapper } from '@/components/ui/pages/visual-merchandising/campaigns/styles/CampaignContent.style';

const CampaignContent: React.FC<
    {
        label: string | null;
        campaignType: CampaignType;
    }
> = (
    {
        label,
        campaignType,
    }
) => {

        const { translations } = useTranslation();
        const { selectedCampaigns, moveFormState } = useAppSelector((state: RootState) => state.campaignsState);
        const { globalCampaigns, targetedCampaigns, selectedFolderCampaigns } = useAppSelector((state: RootState) => state.campaignsState);

        const appDispatch = useAppDispatch();
        const closeForm = () => appDispatch(setMoveFormAction({ type: moveFormState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_MOVE_FORM' }));
        const openForm = () => appDispatch(setMoveFormAction({ type: 'OPEN_MOVE_FORM' }));

        const isMoveDisabled =
            selectedCampaigns.length === 0
            || (campaignType === CampaignType.GLOBAL_CAMPAIGNS && globalCampaigns.length === 0)
            || (campaignType === CampaignType.TARGETED_CAMPAIGNS && targetedCampaigns.length === 0)
            || (campaignType === CampaignType.FOLDER_CAMPAIGNS && selectedFolderCampaigns.length === 0);

        return (
            <>
                <CampaignTabContent>
                    <TitleSubtitleWrapper>
                        <Typography data-automationtestid='content-title'>
                            {label}
                        </Typography>
                        <Typography data-automationtestid='content-subtitle'>
                            {campaignType === CampaignType.TARGETED_CAMPAIGNS
                                ? translations.campaign!.merchandisingTabPanelSubheaderLabel
                                : translations.campaign!.globalCampaignTabPanelSubheaderLabel}
                        </Typography>
                    </TitleSubtitleWrapper>

                    <CampaignTabActions>
                        <CampaignTabButtonGroup>
                            <BulkCampaignDelete isMoveDisabled={isMoveDisabled} />
                            {campaignType !== CampaignType.GLOBAL_CAMPAIGNS && (
                                <Button
                                    variant="outlined"
                                    disabled={isMoveDisabled}
                                    data-automationtestid='movebutton'
                                    onClick={openForm}
                                >
                                    {translations.campaign!.moveToMerchandisingButtonLabel}
                                </Button>
                            )}
                            <AddNewCampaign type={campaignType} />
                        </CampaignTabButtonGroup>
                    </CampaignTabActions>
                </CampaignTabContent>

                {
                    campaignType === CampaignType.GLOBAL_CAMPAIGNS
                        ? (
                            globalCampaigns.length > 0 ? (
                                <CampaignList type={CampaignType.GLOBAL_CAMPAIGNS} campaigns={globalCampaigns} />
                            ) : (
                                <EmptyList type={campaignType} />
                            )
                        ) : campaignType === CampaignType.TARGETED_CAMPAIGNS ? (
                            targetedCampaigns.length > 0 ? (
                                <CampaignList type={CampaignType.TARGETED_CAMPAIGNS} campaigns={targetedCampaigns} />
                            ) : (
                                <EmptyList type={campaignType} />
                            )
                        ) : campaignType === CampaignType.FOLDER_CAMPAIGNS ? (
                            selectedFolderCampaigns.length > 0 ? (
                                <CampaignList type={CampaignType.FOLDER_CAMPAIGNS} campaigns={selectedFolderCampaigns} />
                            ) : (
                                <EmptyList type={campaignType} />
                            )
                        ) : null
                }
                <Dialog
                    open={moveFormState.openDialog}
                    title={translations.campaign!.moveFolderFormEditTitle}
                    onClose={closeForm}>
                    <MoveForm />
                </Dialog>
                <CampaignCreateDialog />
            </>
        );
    };

export default CampaignContent;
