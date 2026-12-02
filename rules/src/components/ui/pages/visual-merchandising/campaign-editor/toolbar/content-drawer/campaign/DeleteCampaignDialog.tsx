import React from 'react';
import { useAppDispatch, useTranslation } from '@/store';
import { removeCampaignAction } from '@/store/campaigns/action';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { setCampaignEditorDialogAction } from '@/store/campaign-editor/action';

const DeleteCampaignDialog: React.FC<
    {
        campaignId: number;
        openDialog: boolean;
        setOpenDialog: React.Dispatch<React.SetStateAction<boolean>>
    }
> = (
    {
        campaignId,
        openDialog,
        setOpenDialog
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const [loading, setLoading] = React.useState(false);

        const handleDeleteField = async () => {
            setLoading(true);
            await appDispatch(removeCampaignAction(campaignId));
            setLoading(false);
            handleClose();
            appDispatch(setCampaignEditorDialogAction({ type: 'CLOSE_EDITOR_DIALOG' }));
        };

        const handleClose = () => setOpenDialog(false);

        return (
            <DeleteDialog
                loading={loading}
                openDialog={openDialog}
                handleClose={handleClose}
                handleAction={handleDeleteField}
                title={translations.campaign!.deleteDialogTitle}
                disagreeText={translations.campaign!.deleteDialogActionButtonCancelLabel}
                agreeText={translations.campaign!.deleteDialogActionButtonDeleteLabel}
                confirmationText={translations.campaign!.deleteDialogContentConfirmationText}
            />
        );
    };

export default DeleteCampaignDialog;
