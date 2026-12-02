import React from 'react';
import { useAppDispatch, useTranslation } from '@/store';
import AlertDialog from '@/components/ui/common/action-dialog/Index';
import { setCampaignChooseWinnerDialogAction, } from '@/store/campaign-editor/experiment-action';

const EndExperimentDialog: React.FC<
    {
        open: boolean,
        setOpen: (_open: boolean) => void
    }
> = (
    {
        open,
        setOpen
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const closeExitDialog = () => setOpen(false);
        const handleAction = () => {
            setOpen(false);
            appDispatch(setCampaignChooseWinnerDialogAction({ type: 'OPEN_DIALOG' }));
        };

        return (
            <AlertDialog
                loading={false}
                openDialog={open}
                handleClose={closeExitDialog}
                handleAction={handleAction}
                title={translations.campaignEditor!.endActiveExperimentText}
                disagreeText={translations.campaignEditor!.exitDialogDisagreeText}
                agreeText={translations.campaignEditor!.alertPopupAcceptText}
                confirmationText={translations.campaignEditor!.experimentDeleteConfirmationText}
            />
        );
    };

export default EndExperimentDialog;
