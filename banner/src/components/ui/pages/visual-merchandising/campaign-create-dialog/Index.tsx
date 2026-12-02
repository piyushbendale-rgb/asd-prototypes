
import { setCampaignTypeSelectFormAction } from '@/store/campaign-editor/action';
import { useAppDispatch, useAppSelector, RootState, useTranslation } from '@/store';
import CampaignCreateForm from '@/components/ui/pages/visual-merchandising/campaign-create-dialog/CampaignCreateForm';
import { Dialog } from '@/components/ui/pages/visual-merchandising/campaign-create-dialog/styles/CampaignDialog.style';

const CampaignCreateDialog = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { campaignTypeSelectFormState } = useAppSelector((state: RootState) => state.campaignEditorState);

    const closeDialog = () => appDispatch(setCampaignTypeSelectFormAction({ type: campaignTypeSelectFormState.edited ? 'OPEN_CAMPAIGN_TYPE_DISCARD_DIALOG' : 'CLOSE_CAMPAIGN_TYPE_FORM' }));

    return (
        <Dialog
            open={campaignTypeSelectFormState.openDialog}
            onClose={closeDialog}
            title={`${translations.campaignCreate![`createCampaignDialogTitle_${campaignTypeSelectFormState.formType}`]}`}>
            <CampaignCreateForm />
        </Dialog>
    );
};

export default CampaignCreateDialog;
