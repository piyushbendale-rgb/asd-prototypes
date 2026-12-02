import React from 'react';
import theme from '@/components/theme';
import { setWindowItem } from '@/store/windowStore';
import { useAppDispatch, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import { removeSessionStorageItem } from '@/utils/sessionStorage';
import AlertDialog from '@/components/ui/common/action-dialog/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { setCampaignEditorDialogAction } from '@/store/campaign-editor/action';

const ExitConfirmationAlertDialog: React.FC = () => {
    const open = useSyncExternalWindowStore('campaignEditorExitDialogOpen') ?? false;
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();

    const handleClose = () => setWindowItem('campaignEditorExitDialogOpen', false);

    const handleAction = () => {
        handleClose();
        appDispatch(setCampaignEditorDialogAction({ type: 'CLOSE_EDITOR_DIALOG' }));
        removeSessionStorageItem('CopiedCampaign');
    };

    return (
        <>
            <Button
                disableRipple
                variant='outlined'
                onClick={() => setWindowItem('campaignEditorExitDialogOpen', true)}
                startIcon={<Icons.ExitToApp />}
                sx={{ color: `${theme.palette.athos.custom03} !important` }}
            >
                {translations.campaignEditor!.exitCampaignEditorLabel}
            </Button>
            <AlertDialog
                loading={false}
                openDialog={open}
                handleClose={handleClose}
                handleAction={handleAction}
                title={translations.campaignEditor!.exitDialogTitle}
                disagreeText={translations.campaignEditor!.exitDialogDisagreeText}
                agreeText={translations.campaignEditor!.exitDialogAgreeText}
                confirmationText={translations.campaignEditor!.exitDialogConfirmationText}
            />
        </>
    );
};

export default ExitConfirmationAlertDialog;
