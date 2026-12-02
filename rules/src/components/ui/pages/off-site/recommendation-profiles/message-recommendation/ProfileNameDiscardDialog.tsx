import React from 'react';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { resetEmailRecommendationEditorStateAction } from '@/store/email-recommendation-editor/action';
import DiscardConfirmationActionDialog from '@/components/ui/common/discard-confirmation-action-dialog/Index';
import { closeDiscardDialogWhenClickedOnNameAction, setFormAction } from '@/store/email-recommendation-profiles/action';

const ProfileNameDiscardDialog: React.FC = () => {
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const { openDiscardDialogWhenClickedOnName } = useAppSelector((state: RootState) => state.emailRecommendationProfilesState);

    const handleCloseDiscardDialog = () => appDispatch(closeDiscardDialogWhenClickedOnNameAction());

    const handleOpenSteps = () => {
        appDispatch(setFormAction({ type: 'CLOSE_PROFILE_EDITOR' }));
        appDispatch(resetEmailRecommendationEditorStateAction());
        handleCloseDiscardDialog();
    };

    return (
        <DiscardConfirmationActionDialog
            openDialog={openDiscardDialogWhenClickedOnName}
            handleClose={handleCloseDiscardDialog}
            handleAction={handleOpenSteps}
            confirmationText={translations.marketingAutomation!.discardChangesDialogConfirmationText}
            title={translations.marketingAutomation!.discardChangesDialogTitle}
            agreeText={translations.marketingAutomation!.discardChangesDialogAgreeButtonText}
            disagreeText={translations.marketingAutomation!.discardChangesDialogDisagreeButtonText}
        />
    );
};

export default ProfileNameDiscardDialog;
