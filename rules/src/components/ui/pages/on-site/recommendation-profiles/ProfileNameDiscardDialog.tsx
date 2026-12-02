import React from 'react';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { resetSiteRecommendationEditorStateAction } from '@/store/site-recommendation-editor/action';
import DiscardConfirmationActionDialog from '@/components/ui/common/discard-confirmation-action-dialog/Index';
import { closeDiscardDialogWhenClickedOnNameAction, setFormAction } from '@/store/site-recommendation-profiles/action';

const ProfileNameDiscardDialog: React.FC = () => {
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const { openDiscardDialogWhenClickedOnName } = useAppSelector((state: RootState) => state.siteRecommendationProfilesState);

    const handleCloseDiscardDialog = () => appDispatch(closeDiscardDialogWhenClickedOnNameAction());

    const handleOpenSteps = () => {
        appDispatch(setFormAction({ type: 'CLOSE_PROFILE_EDITOR' }));
        appDispatch(resetSiteRecommendationEditorStateAction());
        handleCloseDiscardDialog();
    };

    return (
        <DiscardConfirmationActionDialog
            openDialog={openDiscardDialogWhenClickedOnName}
            handleClose={handleCloseDiscardDialog}
            handleAction={handleOpenSteps}
            confirmationText={translations.recommendationProfiles!.discardChangesDialogConfirmationText}
            title={translations.recommendationProfiles!.discardChangesDialogTitle}
            agreeText={translations.recommendationProfiles!.discardChangesDialogAgreeButtonText}
            disagreeText={translations.recommendationProfiles!.discardChangesDialogDisagreeButtonText}
        />
    );
};

export default ProfileNameDiscardDialog;
