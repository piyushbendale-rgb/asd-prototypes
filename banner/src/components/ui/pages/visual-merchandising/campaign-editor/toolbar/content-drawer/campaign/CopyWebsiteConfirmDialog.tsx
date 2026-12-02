import React from 'react';
import { setSelectedWebsiteAction } from '@/store/websites/action';
import AlertDialog from '@/components/ui/common/action-dialog/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { setCopyFormAction, setEditorRedirectBlockedAction } from '@/store/campaign-editor/action';

const CAMPAIGN_EDIT_URL = '/visual-merchandising/campaigns?edit=';

const CopyWebsiteConfirmDialog: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { copyFormState } = useAppSelector((state: RootState) => state.campaignEditorState);

    const closeDialog = () => {
        sessionStorage.removeItem('CopiedCampaign');
        appDispatch(setCopyFormAction({ type: 'CLOSE_WEBSITE_CHANGE_DIALOG' }));
        // Restrict Blocking
        appDispatch(setEditorRedirectBlockedAction(true));
    };

    const onWebsiteChange = () => {
        appDispatch(setSelectedWebsiteAction(copyFormState.activeWebsite.id));
        window.location.href = CAMPAIGN_EDIT_URL;
        appDispatch(setCopyFormAction({ type: 'CLOSE_WEBSITE_CHANGE_DIALOG' }));
    };

    return (
        <AlertDialog
            loading={false}
            handleClose={closeDialog}
            handleAction={onWebsiteChange}
            title={translations.campaignEditor!.websiteChangeAlertDialogTitle}
            openDialog={copyFormState.openWebsiteChangeDialog}
            disagreeText={translations.campaignEditor!.websiteChangeAlertDialogDisagreeText}
            agreeText={translations.campaignEditor!.websiteChangeAlertDialogAgreeText}
            confirmationText={
                <ReplaceStringKeyword
                    inputText={translations.campaignEditor!.websiteChangeAlertDialogConfirmationText}
                    searchText='__website__name__'>
                    <strong>{copyFormState.activeWebsite.name}</strong>
                </ReplaceStringKeyword>
            }
        />
    );
};

export default CopyWebsiteConfirmDialog;
