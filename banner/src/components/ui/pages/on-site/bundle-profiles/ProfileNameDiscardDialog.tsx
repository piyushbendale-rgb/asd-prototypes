import React from 'react';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { resetBundleRecommendationEditorStateAction } from '@/store/bundle-recommendation-editor/action';
import DiscardConfirmationActionDialog from '@/components/ui/common/discard-confirmation-action-dialog/Index';
import { closeDiscardDialogWhenClickedOnNameAction, setFormAction } from '@/store/bundle-recommendation-profiles/action';

const ProfileNameDiscardDialog: React.FC = () => {
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const { openDiscardDialogWhenClickedOnName } = useAppSelector((state: RootState) => state.bundleRecommendationProfilesState);

    const handleCloseDiscardDialog = () => appDispatch(closeDiscardDialogWhenClickedOnNameAction());

    const handleOpenSteps = () => {
        appDispatch(setFormAction({ type: 'CLOSE_PROFILE_EDITOR' }));
        appDispatch(resetBundleRecommendationEditorStateAction());
        handleCloseDiscardDialog();
    };

    return (
        <DiscardConfirmationActionDialog
            openDialog={openDiscardDialogWhenClickedOnName}
            handleClose={handleCloseDiscardDialog}
            handleAction={handleOpenSteps}
            confirmationText={translations.bundleProfiles!.discardChangesDialogConfirmationText}
            title={translations.bundleProfiles!.discardChangesDialogTitle}
            agreeText={translations.bundleProfiles!.discardChangesDialogAgreeButtonText}
            disagreeText={translations.bundleProfiles!.discardChangesDialogDisagreeButtonText}
        />
    );
};

export default ProfileNameDiscardDialog;
