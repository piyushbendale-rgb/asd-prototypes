import React from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { setCopyFormAction, setMultiSiteCopyFormAction } from '@/store/campaign-editor/action';
import CopyWebsiteForm from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/CopyWebsiteForm';
import MultiSiteCopyWebsiteForm from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/multi-site-copy/Index';
import CopyWebsiteConfirmDialog from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/CopyWebsiteConfirmDialog';
import { CopyCampaignMessage, Dialog, Container } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/styles/CopyWebsite.style';

const CopyWebsite: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { parentCampaignEditorState, experimentLiveState, copyFormState, multiSiteCopyFormState } = useAppSelector((state: RootState) => state.campaignEditorState);
    const closeForm = () => {
        appDispatch(setCopyFormAction({ type: copyFormState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_COPY_FORM' }));
    };
    const closeMultiForm = () => {
        appDispatch(setMultiSiteCopyFormAction({ type: multiSiteCopyFormState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_COPY_FORM' }));
    };

    return (
        <Container>
            <Button
                variant='text'
                onClick={() => appDispatch(setCopyFormAction({ type: 'OPEN_COPY_FORM' }))}
                disabled={!parentCampaignEditorState.id || experimentLiveState !== 'EMPTY'}
                startIcon={<Icons.ContentPasteGo />}
            >
                {translations.campaignEditor!.campaignCopyButtonLabel}
            </Button>
            <Button
                variant='text'
                onClick={() => appDispatch(setMultiSiteCopyFormAction({ type: 'OPEN_COPY_FORM' }))}
                disabled={!parentCampaignEditorState.id || experimentLiveState !== 'EMPTY'}
                startIcon={<Icons.ContentPasteGo />}
            >
                {translations.campaignEditor!.campaignMultiSiteCopyCampaignButtonLabel}
            </Button>

            {
                (!parentCampaignEditorState.id || experimentLiveState !== 'EMPTY')
                && (
                    <CopyCampaignMessage>
                        {translations.campaignEditor!.copyButtonNotSaveMessage}
                    </CopyCampaignMessage>
                )
            }

            <Dialog
                open={copyFormState.openDialog}
                title={translations.campaignEditor!.copyFormDialogTitle}
                onClose={closeForm}
            >
                <CopyWebsiteForm />
            </Dialog>
            <Dialog
                open={multiSiteCopyFormState.openDialog}
                title={translations.campaignEditor!.copyFormDialogTitle}
                onClose={closeMultiForm}
            >
                <MultiSiteCopyWebsiteForm />
            </Dialog>
            <CopyWebsiteConfirmDialog />
        </Container>
    );
};

export default CopyWebsite;

