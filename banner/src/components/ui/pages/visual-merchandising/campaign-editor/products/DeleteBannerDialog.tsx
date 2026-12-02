import React from 'react';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { setChildCampaignEditorFormAction, setParentCampaignEditorFormStateAction } from '@/store/campaign-editor/action';

const DeleteBannerDialog: React.FC<{
    index: number;
    openDialog: boolean;
    setOpenDialog: React.Dispatch<React.SetStateAction<boolean>>
}
> = (
    {
        index,
        openDialog,
        setOpenDialog
    }
) => {
        const {
            childCampaignEditorFormState,
            currentCampaignIndex,
            experimentLiveState,
            parentCampaignEditorState,

        } = useAppSelector((state: RootState) => state.campaignEditorState);
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
        const [loading, setLoading] = React.useState(false);

        const handleRemoveBanner = () => {
            setLoading(true);
            const updatedContents = currentCampaign.contents
                .filter((_, i) => i !== index)
                .map((c, i) => ({ ...c, index: i }));
            if (experimentLiveState !== 'EMPTY') {
                appDispatch(setChildCampaignEditorFormAction('BANNERS', {
                    contents: updatedContents,
                }, true));
            } else {
                appDispatch(setParentCampaignEditorFormStateAction('BANNERS', {
                    contents: updatedContents,
                }, true));
            }
            setLoading(false);
            handleClose();
        };

        const handleClose = () => setOpenDialog(false);

        return (
            <DeleteDialog
                loading={loading}
                openDialog={openDialog}
                handleClose={handleClose}
                handleAction={handleRemoveBanner}
                title={translations.campaignEditor!.deleteBannerDialogTitle}
                disagreeText={translations.campaignEditor!.deleteBannerDialogActionButtonCancelLabel}
                agreeText={translations.campaignEditor!.deleteBannerDialogActionButtonDeleteLabel}
                confirmationText={translations.campaignEditor!.deleteBannerDialogContentConfirmationText}
            />
        );
    };

export default DeleteBannerDialog;
